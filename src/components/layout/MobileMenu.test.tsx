import Link from "next/link";
import { beforeEach, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));
beforeEach(() => {
  vi.mocked(usePathname).mockReturnValue("/");
});

function layout() {
  return (
    <>
      <Link href="/">Site name</Link>
      <MobileMenu linkClassName="link" />
      <button>After menu</button>
    </>
  );
}

const toggle = () => screen.getByRole("button", { name: "Menu" });
const menu = () => screen.queryByRole("navigation", { name: "Main" });

async function openMenu() {
  const user = userEvent.setup();
  const view = render(layout());
  await user.click(toggle());
  expect(toggle()).toHaveAttribute("aria-expanded", "true");
  return { user, view };
}

it("focuses the first link, then returns focus on document Escape", async () => {
  await openMenu();
  expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(menu()).toBeNull();
  expect(toggle()).toHaveFocus();
});

it("dismisses on a site-name tap without moving focus to the toggle", async () => {
  await openMenu();
  fireEvent.pointerDown(screen.getByRole("link", { name: "Site name" }), {
    pointerType: "touch",
  });
  expect(menu()).toBeNull();
  expect(toggle()).not.toHaveFocus();
});

it("leaves focus on an outside control when clicked", async () => {
  const { user } = await openMenu();
  const after = screen.getByRole("button", { name: "After menu" });
  await user.click(after);
  expect(menu()).toBeNull();
  expect(after).toHaveFocus();
});

it("ignores pointer events inside, including on the toggle icon", async () => {
  const user = userEvent.setup();
  render(layout());
  const icon = toggle().querySelector("svg");
  if (!icon) throw new Error("Missing menu icon");
  await user.click(toggle());
  expect(toggle().querySelector("svg")).toBe(icon);
  fireEvent.pointerDown(screen.getByRole("navigation"));
  expect(menu()).not.toBeNull();
  await user.click(icon);
  expect(menu()).toBeNull();
});

it("dismisses only after Tab leaves the last link", async () => {
  const { user } = await openMenu();
  const links = screen.getByRole("navigation").querySelectorAll("a");
  for (const link of Array.from(links).slice(1)) {
    await user.tab();
    expect(link).toHaveFocus();
  }
  await user.tab();
  expect(menu()).toBeNull();
  expect(screen.getByRole("button", { name: "After menu" })).toHaveFocus();
});

it("keeps the toggle inside the Shift+Tab boundary", async () => {
  const { user } = await openMenu();
  await user.tab({ shift: true });
  expect(toggle()).toHaveFocus();
  expect(menu()).not.toBeNull();
  await user.tab({ shift: true });
  expect(menu()).toBeNull();
  expect(screen.getByRole("link", { name: "Site name" })).toHaveFocus();
});

it("returns focus on a current-page link", async () => {
  const { user } = await openMenu();
  await user.click(screen.getByRole("link", { name: "Home" }));
  expect(menu()).toBeNull();
  expect(toggle()).toHaveFocus();
});

it("closes immediately on another link without refocusing the toggle", async () => {
  const { user } = await openMenu();
  const projects = screen.getByRole("link", { name: "Projects" });
  projects.addEventListener("click", (event) => event.preventDefault());
  await user.click(projects);
  expect(menu()).toBeNull();
  expect(toggle()).not.toHaveFocus();
});

it("resets on a pathname change and stays closed on return", async () => {
  const { view } = await openMenu();
  vi.mocked(usePathname).mockReturnValue("/projects");
  view.rerender(layout());
  expect(menu()).toBeNull();
  vi.mocked(usePathname).mockReturnValue("/");
  view.rerender(layout());
  expect(menu()).toBeNull();
  expect(toggle()).toHaveAttribute("aria-expanded", "false");
});

it("does not intercept Escape while closed", async () => {
  const { user } = await openMenu();
  await user.keyboard("{Escape}");
  const after = screen.getByRole("button", { name: "After menu" });
  await user.click(after);
  await user.keyboard("{Escape}");
  expect(after).toHaveFocus();
});
