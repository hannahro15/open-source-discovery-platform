import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { navLinks } from "@/lib/site";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe("SiteHeader", () => {
  it("has a skip link to the main content", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<SiteHeader />);

    expect(
      screen.getByRole("link", { name: "Skip to main content" }),
    ).toHaveAttribute("href", "#main");
  });

  it("shows every link in navLinks", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<SiteHeader />);

    const main = screen.getByRole("navigation", { name: "Main" });
    for (const { href, label } of navLinks) {
      expect(
        main.querySelector(`a[href="${href}"]`),
        `${label} link`,
      ).not.toBeNull();
    }
  });
});
