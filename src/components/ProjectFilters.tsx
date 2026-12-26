"use client";

import { helpTypeLabels, helpTypes } from "@/lib/listingRules";
import type { ProjectFilterValues } from "@/lib/projects";

export interface ProjectFiltersProps {
  searchInputRef: React.Ref<HTMLInputElement>;
  languages: readonly string[];
  topics: readonly string[];
  selected: ProjectFilterValues;
  onChange: (patch: Partial<ProjectFilterValues>) => void;
  onClear: () => void;
}

const controlClassName =
  "w-full rounded border border-[var(--filter-control-border)] bg-white px-3 py-2 text-base md:text-sm text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function ProjectFilters({
  searchInputRef,
  languages,
  topics,
  selected,
  onChange,
  onClear,
}: ProjectFiltersProps) {
  return (
    <div className="mt-6 rounded-lg border border-[var(--filter-bar-border)] bg-[var(--filter-bar)] p-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="project-filter-q"
            className="text-sm font-medium text-black/85"
          >
            Search projects
          </label>
          <input
            ref={searchInputRef}
            id="project-filter-q"
            name="project-filter-q"
            type="search"
            className={controlClassName}
            value={selected.q ?? ""}
            onChange={(e) => onChange({ q: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="project-filter-language"
            className="text-sm font-medium text-black/85"
          >
            Language
          </label>
          <select
            id="project-filter-language"
            name="project-filter-language"
            className={controlClassName}
            value={selected.language ?? ""}
            onChange={(e) => onChange({ language: e.target.value })}
          >
            <option value="">All languages</option>
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="project-filter-help"
            className="text-sm font-medium text-black/85"
          >
            Kind of help
          </label>
          <select
            id="project-filter-help"
            name="project-filter-help"
            className={controlClassName}
            value={selected.help ?? ""}
            onChange={(e) =>
              onChange({
                help: (e.target.value ||
                  undefined) as ProjectFilterValues["help"],
              })
            }
          >
            <option value="">All kinds of help</option>
            {helpTypes.map((helpType) => (
              <option key={helpType} value={helpType}>
                {helpTypeLabels[helpType]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="project-filter-topic"
            className="text-sm font-medium text-black/85"
          >
            Topic
          </label>
          <select
            id="project-filter-topic"
            name="project-filter-topic"
            className={controlClassName}
            value={selected.topic ?? ""}
            onChange={(e) => onChange({ topic: e.target.value })}
          >
            <option value="">All topics</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <button
          type="button"
          className="link text-sm font-medium"
          onClick={onClear}
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}
