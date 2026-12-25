"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selected = normalizeProjectFilters(
    Object.fromEntries(searchParams.entries()),
  );
  const filtered = filterProjects(projects, selected);
  const inputSelected = { ...selected, q: searchParams.get("q") ?? "" };

  function update(patch: Partial<ProjectFilterValues>) {
    const nextValues: ProjectFilterValues = { ...selected, ...patch };
    const rawQ = patch.q ?? searchParams.get("q") ?? "";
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
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function clear() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <>
      <ProjectFilters
        languages={languages}
        topics={topics}
        selected={inputSelected}
        onChange={update}
        onClear={clear}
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
            <button type="button" className="link" onClick={clear}>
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
