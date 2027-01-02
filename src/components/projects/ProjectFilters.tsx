"use client";

import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { helpTypeLabels, helpTypes } from "@/lib/listingRules";
import type { ProjectFilterValues } from "@/lib/projectHelpers";

interface ProjectFiltersBaseProps {
  languages: readonly string[];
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

const ALL = "__all__";

const labelClassName = "text-sm font-medium text-foreground";

function FilterSelect({
  id,
  label,
  allLabel,
  options,
  value,
  disabled,
  onValueChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  options: readonly { value: string; label: string }[];
  value?: string;
  disabled: boolean;
  onValueChange: (value: string) => void;
}) {
  const items = [{ value: ALL, label: allLabel }, ...options];

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <Select
        name={id}
        items={items}
        // "||" so that an empty string also shows the "All" label.
        value={value || ALL}
        onValueChange={(next) =>
          onValueChange(!next || next === ALL ? "" : String(next))
        }
        disabled={disabled}
      >
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function ProjectFilters({
  searchInputRef,
  languages,
  selected = {},
  appliedCount = 0,
  onChange,
  onApply,
  onClear,
  disabled = false,
}: ProjectFiltersProps) {
  const [isOpen, setIsOpen] = useState(true);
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
      className="grid grid-cols-1 gap-4 rounded-xl border border-filter-bar-border bg-filter-bar p-4 md:grid-cols-2 md:p-5 lg:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]"
    >
      <div className="flex min-w-0 flex-col gap-1.5 md:col-span-full lg:col-span-1">
        <label htmlFor="project-filter-q" className={labelClassName}>
          Search projects
        </label>
        <div className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 hidden size-4 -translate-y-1/2 text-muted md:block"
            />
            <Input
              ref={searchInputRef}
              id="project-filter-q"
              name="project-filter-q"
              type="search"
              placeholder="Name or keyword"
              className="h-11 min-h-11 w-full rounded-lg border-filter-control-border bg-filter-control-background px-4 text-base md:pl-11 dark:bg-filter-control-background"
              disabled={disabled}
              value={selected.q ?? ""}
              onChange={(e) => onChange?.({ q: e.target.value })}
            />
          </div>
          <Button
            type="submit"
            size="icon"
            aria-label="Search"
            className="size-11 md:hidden"
            disabled={disabled}
          >
            <Search aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Button
        ref={filtersButtonRef}
        type="button"
        variant="outline"
        aria-controls="project-filter-panel"
        aria-expanded={isOpen}
        className="min-h-11 w-full border-filter-control-border bg-filter-control-background text-foreground md:hidden"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
      >
        <SlidersHorizontal aria-hidden="true" className="size-5" />
        {appliedCount > 0 ? `Filters (${appliedCount})` : "Filters"}
        <ChevronDown
          aria-hidden="true"
          className={`ml-auto size-4 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
        />
      </Button>

      {/* On desktop its children are cells of the form's own grid. */}
      <div
        id="project-filter-panel"
        className={`${isOpen ? "grid" : "hidden"} gap-4 md:contents`}
      >
        <FilterSelect
          id="project-filter-language"
          label="Language"
          allLabel="All languages"
          options={languages.map((language) => ({
            value: language,
            label: language,
          }))}
          value={selected.language}
          disabled={disabled}
          onValueChange={(language) => onChange?.({ language })}
        />
        <FilterSelect
          id="project-filter-help"
          label="Kind of help"
          allLabel="All kinds of help"
          options={helpTypes.map((helpType) => ({
            value: helpType,
            label: helpTypeLabels[helpType],
          }))}
          value={selected.help}
          disabled={disabled}
          onValueChange={(help) =>
            onChange?.({
              help: (help || undefined) as ProjectFilterValues["help"],
            })
          }
        />
        <div className="flex flex-col-reverse gap-2 border-t border-filter-bar-border pt-4 md:col-span-full md:flex-row md:justify-end md:gap-4">
          <Button
            type="button"
            variant="link"
            className="min-h-11 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
            disabled={disabled}
            onClick={onClear}
          >
            Clear filters
          </Button>
          <Button
            type="submit"
            className="w-full md:w-auto"
            disabled={disabled}
          >
            Apply filters
          </Button>
        </div>
      </div>
    </form>
  );
}
