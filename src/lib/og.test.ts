import { describe, expect, it } from "vitest";
import { clampOgText, splitHighlightedTitle } from "@/lib/og";

describe("clampOgText", () => {
  it("returns short text unchanged", () => {
    expect(clampOgText("Open source", 20)).toBe("Open source");
  });

  it("cuts long text and adds an ellipsis", () => {
    expect(clampOgText("A very long project name", 12)).toBe("A very long…");
  });
});

describe("splitHighlightedTitle", () => {
  it("puts each word in its own item and marks the highlight", () => {
    expect(
      splitHighlightedTitle(
        "Find projects that need contributors",
        "contributors",
      ),
    ).toEqual([
      { word: "Find", highlighted: false },
      { word: "projects", highlighted: false },
      { word: "that", highlighted: false },
      { word: "need", highlighted: false },
      { word: "contributors", highlighted: true },
    ]);
  });

  it("keeps the words after a highlight in the middle", () => {
    expect(
      splitHighlightedTitle("Help new contributors today", "new contributors"),
    ).toEqual([
      { word: "Help", highlighted: false },
      { word: "new", highlighted: true },
      { word: "contributors", highlighted: true },
      { word: "today", highlighted: false },
    ]);
  });

  it("returns null without a highlight found in the title", () => {
    expect(splitHighlightedTitle("A project")).toBeNull();
    expect(splitHighlightedTitle("A project", "missing")).toBeNull();
  });
});
