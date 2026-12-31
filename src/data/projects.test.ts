import { describe, expect, it } from "vitest";
import projectsData from "@/data/projects.json";
import {
  helpTypes,
  maxProjectDescriptionLength,
  maxProjectNameLength,
  maxTopicLength,
  repoUrlPattern,
} from "@/lib/listingRules";

// projects.json is edited by hand, so check every entry here: a bad entry
// should fail `npm test` with a message naming the entry and the rule,
// instead of breaking the projects page after it is merged.

const requiredFields = [
  "id",
  "name",
  "slug",
  "repoUrl",
  "description",
  "addedOn",
  "helpTypes",
  "topics",
] as const;

// Optional fields that later features read (#289, #155).
const optionalFields = ["language", "frameworks", "issueLabels"] as const;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

type Entry = Record<string, unknown>;

function isNonEmptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function checkTextList(
  label: string,
  field: string,
  value: unknown,
  errors: string[],
  { allowEmpty = false }: { allowEmpty?: boolean } = {},
): string[] | undefined {
  if (!Array.isArray(value) || value.some((item) => !isNonEmptyText(item))) {
    errors.push(`${label}: ${field} must be a list of non-empty text`);
    return undefined;
  }
  if (!allowEmpty && value.length === 0) {
    errors.push(`${label}: ${field} must not be empty`);
  }
  if (new Set(value).size !== value.length) {
    errors.push(`${label}: ${field} must not repeat a value`);
  }
  return value as string[];
}

function checkIssueLabels(label: string, value: unknown, errors: string[]) {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    Object.keys(value).length === 0 ||
    Object.keys(value).some((key) => key !== "beginner" && key !== "helpWanted")
  ) {
    errors.push(
      `${label}: issueLabels must have a beginner list, a helpWanted list or both`,
    );
    return;
  }
  for (const [group, labels] of Object.entries(value)) {
    checkTextList(label, `issueLabels.${group}`, labels, errors);
  }
}

function validateProjects(entries: unknown): string[] {
  const errors: string[] = [];
  if (!Array.isArray(entries)) {
    return ["projects.json: the top level must be a list of entries"];
  }

  const seen = {
    id: new Map<unknown, string>(),
    slug: new Map<unknown, string>(),
    repoUrl: new Map<string, string>(),
  };

  entries.forEach((raw, index) => {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      errors.push(`entry ${index + 1}: each entry must be an object`);
      return;
    }
    const entry = raw as Entry;
    const label = isNonEmptyText(entry.name)
      ? `"${entry.name}"`
      : `entry ${index + 1}`;

    for (const field of requiredFields) {
      if (!(field in entry)) {
        errors.push(`${label}: ${field} is missing`);
      }
    }
    for (const field of Object.keys(entry)) {
      if (
        !(requiredFields as readonly string[]).includes(field) &&
        !(optionalFields as readonly string[]).includes(field)
      ) {
        errors.push(`${label}: ${field} is not a known field`);
      }
    }

    if ("id" in entry) {
      if (!Number.isInteger(entry.id) || (entry.id as number) <= 0) {
        errors.push(`${label}: id must be a whole number above 0`);
      } else if (seen.id.has(entry.id)) {
        errors.push(
          `${label}: id ${entry.id} is already used by ${seen.id.get(entry.id)}`,
        );
      } else {
        seen.id.set(entry.id, label);
      }
    }

    if ("name" in entry) {
      if (!isNonEmptyText(entry.name)) {
        errors.push(`${label}: name must not be empty`);
      } else if (entry.name.length > maxProjectNameLength) {
        errors.push(
          `${label}: name must be at most ${maxProjectNameLength} characters`,
        );
      }
    }

    if ("slug" in entry) {
      if (!isNonEmptyText(entry.slug) || !slugPattern.test(entry.slug)) {
        errors.push(
          `${label}: slug must be lowercase letters, numbers and hyphens`,
        );
      } else if (seen.slug.has(entry.slug)) {
        errors.push(
          `${label}: slug "${entry.slug}" is already used by ${seen.slug.get(entry.slug)}`,
        );
      } else {
        seen.slug.set(entry.slug, label);
      }
    }

    if ("repoUrl" in entry) {
      if (
        !isNonEmptyText(entry.repoUrl) ||
        !repoUrlPattern.test(entry.repoUrl) ||
        /\.git$/i.test(entry.repoUrl)
      ) {
        errors.push(
          `${label}: repoUrl must look like https://github.com/<owner>/<repo>`,
        );
      } else {
        const key = entry.repoUrl.toLowerCase();
        if (seen.repoUrl.has(key)) {
          errors.push(
            `${label}: repoUrl is already listed by ${seen.repoUrl.get(key)}`,
          );
        } else {
          seen.repoUrl.set(key, label);
        }
      }
    }

    if ("description" in entry) {
      if (!isNonEmptyText(entry.description)) {
        errors.push(`${label}: description must not be empty`);
      } else if (entry.description.length > maxProjectDescriptionLength) {
        errors.push(
          `${label}: description must be at most ${maxProjectDescriptionLength} characters`,
        );
      }
    }

    if ("addedOn" in entry) {
      const value = entry.addedOn;
      const parsed =
        isNonEmptyText(value) && datePattern.test(value)
          ? new Date(`${value}T00:00:00Z`)
          : undefined;
      if (
        !parsed ||
        Number.isNaN(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== value
      ) {
        errors.push(
          `${label}: addedOn must be a real date in YYYY-MM-DD format`,
        );
      } else if (parsed.getTime() > Date.now()) {
        errors.push(`${label}: addedOn must not be in the future`);
      }
    }

    if ("helpTypes" in entry) {
      const values = checkTextList(label, "helpTypes", entry.helpTypes, errors);
      for (const value of values ?? []) {
        if (!(helpTypes as readonly string[]).includes(value)) {
          errors.push(
            `${label}: helpTypes can only contain ${helpTypes.join(", ")}`,
          );
          break;
        }
      }
    }

    if ("topics" in entry) {
      const values = checkTextList(label, "topics", entry.topics, errors, {
        allowEmpty: true,
      });
      for (const value of values ?? []) {
        if (!slugPattern.test(value) || value.length > maxTopicLength) {
          errors.push(
            `${label}: topics must be short lowercase tags (at most ${maxTopicLength} characters)`,
          );
          break;
        }
      }
    }

    if ("language" in entry && !isNonEmptyText(entry.language)) {
      errors.push(`${label}: language must be non-empty text`);
    }
    if ("frameworks" in entry) {
      checkTextList(label, "frameworks", entry.frameworks, errors);
    }
    if ("issueLabels" in entry) {
      checkIssueLabels(label, entry.issueLabels, errors);
    }
  });

  return errors;
}

describe("projects.json", () => {
  it("every entry follows the listing rules", () => {
    expect(validateProjects(projectsData)).toEqual([]);
  });

  it("names the entry and the rule when an entry is broken", () => {
    const [first] = projectsData as Entry[];
    const broken = [
      { ...first, repoUrl: "https://github.com/owner/repo.git" },
      { ...first, id: first.id, slug: "other-slug", addedOn: "2026-02-30" },
      { ...first, id: 99, slug: first.slug, name: "x".repeat(61) },
    ];
    const errors = validateProjects(broken);
    expect(errors).toContain(
      `"${first.name}": repoUrl must look like https://github.com/<owner>/<repo>`,
    );
    expect(errors.some((error) => error.includes("addedOn"))).toBe(true);
    expect(errors.some((error) => error.includes("already used"))).toBe(true);
    expect(errors.some((error) => error.includes("name must be"))).toBe(true);
  });

  it("accepts issueLabels with a list for either group or both", () => {
    const [first] = projectsData as Entry[];
    const check = (issueLabels: unknown) =>
      validateProjects([{ ...first, issueLabels }]);

    expect(check({ beginner: ["easy"], helpWanted: ["bounty"] })).toEqual([]);
    expect(check({ helpWanted: ["bounty"] })).toEqual([]);
    for (const wrong of [["easy"], {}, { easy: ["easy"] }]) {
      expect(check(wrong)).toEqual([
        `"${first.name}": issueLabels must have a beginner list, a helpWanted list or both`,
      ]);
    }
    expect(check({ beginner: [] })).toEqual([
      `"${first.name}": issueLabels.beginner must not be empty`,
    ]);
  });
});
