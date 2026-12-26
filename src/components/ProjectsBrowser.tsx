"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ProjectFilters } from "@/components/ProjectFilters";
import { ProjectList } from "@/components/ProjectList";
import { filterProjects, normalizeProjectFilters } from "@/lib/projects";
import type { Project, ProjectFilterValues } from "@/lib/projects";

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
  const [searchText, setSearchText] = useState(
    searchParams.get("q") ?? "",
  );

  useEffect(() => {
    const syncSearch = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchText(params.get("q") ?? "");
    };

    window.addEventListener("popstate", syncSearch);
    return () => window.removeEventListener("popstate", syncSearch);
  }, []);

  const selected = normalizeProjectFilters({
    ...Object.fromEntries(searchParams.entries()),
    q: searchText,
  });
  const filtered = filterProjects(projects, selected);
  const inputSelected = { ...selected, q: searchText };

  function update(patch: Partial<ProjectFilterValues>) {
    const current = new URLSearchParams(window.location.search);
    const nextValues: ProjectFilterValues = {
      ...normalizeProjectFilters(Object.fromEntries(current.entries())),
      ...patch,
    };
    const rawQ = patch.q ?? searchText;

    if (patch.q !== undefined) {
      setSearchText(patch.q);
    }

    const next = new URLSearchParams();
    for (const key of FILTER_KEYS) {
      if (key === "q") {
        if (rawQ.trim()) next.set("q", rawQ);
      } else {
        const value = nextValues[key]?.trim();
        if (value) next.set(key, value);
      }
    }
    // "page" intentionally omitted (future #54 compat)
    const query = next.toString();
    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname,
    );
  }

  function clear() {
    setSearchText("");
    window.history.replaceState(null, "", pathname);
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
        selected={inputSelected}
        onChange={update}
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