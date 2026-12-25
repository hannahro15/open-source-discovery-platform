export const helpTypes = ["code", "docs", "design", "testing"] as const;

export type HelpType = (typeof helpTypes)[number];

// Shared by the submit form and the project cards, so both use the same wording.
export const helpTypeLabels: Record<HelpType, string> = {
  code: "Code",
  docs: "Docs and writing",
  design: "Design and accessibility",
  testing: "Testing and review",
};
