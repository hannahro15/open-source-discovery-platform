import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/layout/SiteFooter";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

describe("SiteFooter", () => {
  it("links to the privacy policy and the licence", async () => {
    render(await SiteFooter());

    expect(
      screen.getByRole("link", { name: "Privacy policy" }),
    ).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "MIT License" })).toHaveAttribute(
      "href",
      expect.stringMatching(/\/blob\/main\/LICENSE$/),
    );
  });
});
