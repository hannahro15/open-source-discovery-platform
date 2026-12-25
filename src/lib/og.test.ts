import { describe, expect, it } from "vitest";
import { clampOgText } from "@/lib/og";

describe("clampOgText", () => {
  it("returns short text unchanged", () => {
    expect(clampOgText("Open source", 20)).toBe("Open source");
  });

  it("cuts long text and adds an ellipsis", () => {
    expect(clampOgText("A very long project name", 12)).toBe("A very long…");
  });
});
