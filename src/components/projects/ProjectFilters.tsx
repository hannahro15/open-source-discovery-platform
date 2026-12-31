"use client";

import { useRef, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { helpTypeLabels, helpTypes } from "@/lib/listingRules";
import type { ProjectFilterValues } from "@/lib/projectHelpers";

interface ProjectFiltersBaseProps {
  languages: readonly string[];
  topics: readonly string[];
}

// The disabled version is the loading fallback on the projects page: the
// same bar, turned off until the page is ready, so it needs no handlers
// (a server component couldn't pass them anyway).
export type ProjectFiltersProps = ProjectFiltersBaseProps &
  (
    | {
        disabled?: false;
        searchInputRef: React.Ref<HTMLInputElement>;
        selected: ProjectFilterValues;
        appliedCount: number;
        onChange: (patch: Partial<ProjectFilterValues>) => void;
        onApply: () => void;
        onClear: () => void;
      }
    | {
        disabled: true;
        searchInputRef?: never;
        selected?: ProjectFilterValues;
        appliedCount?: never;
        onChange?: never;
        onApply?: never;
        onClear?: never;
      }
  );

const controlClassName =
  "w-full rounded border border-[var(--filter-control-border)] bg-white px-3 py-2 text-base md:text-sm text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60";

const phoneButtonClassName =
  "flex min-h-11 items-center justify-center rounded border border-[var(--filter-control-border)] bg-white text-base font-medium text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60 md:hidden";

export function ProjectFilters({
  searchInputRef,
  languages,
  topics,
  selected = {},
  appliedCount = 0,
  onChange,
  onApply,
  onClear,
  disabled = false,
}: ProjectFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply?.();
    setIsOpen(false);
    // Does nothing on desktop, where this button is hidden.
    filtersButtonRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-lg border border-[var(--filter-bar-border)] bg-[var(--filter-bar)] p-4 md:grid-cols-2 lg:grid-cols-4"
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="project-filter-q"
          className="text-sm font-medium text-black/85"
        >
          Search projects
        </label>
        <div className="flex gap-2">
          <input
            ref={searchInputRef}
            id="project-filter-q"
            name="project-filter-q"
            type="search"
            className={controlClassName}
            disabled={disabled}
            value={selected.q ?? ""}
            onChange={(e) => onChange?.({ q: e.target.value })}
          />
          <button
            type="submit"
            aria-label="Search"
            className={`${phoneButtonClassName} min-w-11 shrink-0`}
            disabled={disabled}
          >
            <Search aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <button
        ref={filtersButtonRef}
        type="button"
        aria-controls="project-filter-panel"
        aria-expanded={isOpen}
        className={`${phoneButtonClassName} gap-2`}
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
      >
        <SlidersHorizontal aria-hidden="true" className="size-5" />
        {appliedCount > 0 ? `Filters (${appliedCount})` : "Filters"}
      </button>

      {/* On desktop its children are cells of the form's own grid. */}
      <div
        id="project-filter-panel"
        className={`${isOpen ? "grid" : "hidden"} gap-4 md:contents`}
      >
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
            disabled={disabled}
            value={selected.language ?? ""}
            onChange={(e) => onChange?.({ language: e.target.value })}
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
            disabled={disabled}
            value={selected.help ?? ""}
            onChange={(e) =>
              onChange?.({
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
            disabled={disabled}
            value={selected.topic ?? ""}
            onChange={(e) => onChange?.({ topic: e.target.value })}
          >
            <option value="">All topics</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:col-span-full">
          <button
            type="submit"
            className="btn min-h-11 text-sm font-medium disabled:cursor-not-allowed! disabled:opacity-60"
            disabled={disabled}
          >
            Apply filters
          </button>
          <button
            type="button"
            className="link min-h-11 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
            disabled={disabled}
            onClick={onClear}
          >
            Clear filters
          </button>
        </div>
      </div>
    </form>
  );
}
