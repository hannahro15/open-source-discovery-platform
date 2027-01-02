import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import { NavLinks } from "@/components/layout/NavLinks";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe("NavLinks", () => {
  it.each([
    { pathname: "/projects", current: "page" },
    { pathname: "/projects/hello-world", current: "true" },
  ])("marks Projects as $current on $pathname", ({ pathname, current }) => {
    vi.mocked(usePathname).mockReturnValue(pathname);
    render(<NavLinks linkClassName="" />);

    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      current,
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks only Submit a project on /projects/submit", () => {
    vi.mocked(usePathname).mockReturnValue("/projects/submit");
    render(<NavLinks linkClassName="" />);

    expect(
      screen.getByRole("link", { name: "Submit a project" }),
    ).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Projects" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});
