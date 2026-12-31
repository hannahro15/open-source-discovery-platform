"use client";

import { useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectList } from "@/components/projects/ProjectList";
import { filterProjects, normalizeProjectFilters } from "@/lib/projectHelpers";
import type { Project, ProjectFilterValues } from "@/lib/projectHelpers";

const FILTER_KEYS = ["language", "topic", "help", "q"] as const;

export function ProjectsBrowser({
  projects,
  languages,
  topics,
}: {
  projects: readonly Project[];
  languages: readonly string[];
  topics: readonly string[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const urlQuery = searchParams.toString();
  const selected = normalizeProjectFilters(
    Object.fromEntries(searchParams.entries()),
    languages,
    topics,
  );
  const [draft, setDraft] = useState({
    values: selected,
    observedQuery: urlQuery,
    writtenQuery: null as string | null,
  });

  // The boxes keep what was chosen until it's applied. Next updates
  // searchParams a moment after we write the URL, so our own change leaves the
  // boxes alone, but a link or Back/Forward fills them in from the URL.
  if (urlQuery !== draft.observedQuery) {
    setDraft({
      values: urlQuery === draft.writtenQuery ? draft.values : selected,
      observedQuery: urlQuery,
      writtenQuery: null,
    });
  }

  const filtered = filterProjects(projects, selected);

  function show(values: ProjectFilterValues) {
    const next = new URLSearchParams();
    for (const key of FILTER_KEYS) {
      const value = values[key]?.trim();
      if (value) next.set(key, value);
    }
    // "page" intentionally omitted (future #54 compat)
    const query = next.toString();
    setDraft((previous) => ({ ...previous, values, writtenQuery: query }));
    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname,
    );
  }

  function clear() {
    show({});
  }

  function clearAndFocus() {
    clear();
    searchInputRef.current?.focus();
  }

  return (
    <>
      <ProjectFilters
        languages={languages}
        topics={topics}
        selected={draft.values}
        appliedCount={Object.values(selected).filter(Boolean).length}
        onChange={(patch) =>
          setDraft((previous) => ({
            ...previous,
            values: { ...previous.values, ...patch },
          }))
        }
        onApply={() => show(draft.values)}
        onClear={clear}
        searchInputRef={searchInputRef}
      />
      <p
        className="mt-4 text-sm text-slate-700"
        aria-live="polite"
        aria-atomic="true"
      >
        {filtered.length} {filtered.length === 1 ? "project" : "projects"} found
      </p>
      {filtered.length === 0 ? (
        <div
          className="mt-8 rounded-lg border border-black/10 bg-white p-6 text-center"
          role="status"
        >
          <p className="font-medium text-slate-900">
            No projects match these filters.
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Try removing a filter or{" "}
            <button type="button" className="link" onClick={clearAndFocus}>
              clear all filters
            </button>
            .
          </p>
        </div>
      ) : (
        <div className="mt-8">
          <ProjectList projects={filtered} />
        </div>
      )}
    </>
  );
}
