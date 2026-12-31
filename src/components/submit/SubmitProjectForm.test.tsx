import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { SubmitProjectForm } from "@/components/submit/SubmitProjectForm";
import { cleanRepoUrl } from "@/lib/listingRules";

const nameInput = () => screen.getByLabelText("Project name");
const repoInput = () => screen.getByLabelText("GitHub repository link");
const descriptionInput = () => screen.getByLabelText("Project description");
const codeCheckbox = () => screen.getByRole("checkbox", { name: "Code" });
const guidelinesCheckbox = () =>
  screen.getByRole("checkbox", { name: "My project meets the listing rules" });

// The Submit button is disabled until submissions open.
const submit = () =>
  fireEvent.submit(screen.getByRole("form", { name: "Submit a project" }));

describe("SubmitProjectForm", () => {
  beforeEach(() => {
    render(<SubmitProjectForm />);
  });

  it("shows an error next to each missing field and focuses the first", () => {
    submit();

    for (const [field, message] of [
      [nameInput(), /enter the project's name/i],
      [repoInput(), /enter the link/i],
      [descriptionInput(), /enter a short description/i],
      [codeCheckbox(), /at least one/i],
      [guidelinesCheckbox(), /listing rules/i],
    ] as const) {
      expect(field).toBeInvalid();
      expect(field).toHaveAccessibleDescription(message);
    }
    expect(nameInput()).toHaveFocus();
    expect(screen.getByLabelText("Topics (optional)")).toBeValid();
  });

  it("keeps what was typed and focuses the field that is wrong", async () => {
    const user = userEvent.setup();
    const longDescription = "a".repeat(201);
    await user.type(nameInput(), "Musical Match Saga");
    await user.type(repoInput(), "https://github.com/owner/repo/issues");
    await user.click(descriptionInput());
    await user.paste(longDescription);
    await user.click(codeCheckbox());
    await user.click(guidelinesCheckbox());
    submit();

    expect(nameInput()).not.toHaveAttribute("aria-invalid");
    expect(repoInput()).toHaveFocus();
    expect(repoInput()).toHaveValue("https://github.com/owner/repo/issues");
    expect(repoInput()).toHaveAccessibleDescription(/must look like/i);
    expect(descriptionInput()).toHaveValue(longDescription);
    expect(descriptionInput()).toHaveAccessibleDescription(/this one has 201/i);
    expect(codeCheckbox()).toBeChecked();
  });

  it("accepts a complete form and tidies the link", async () => {
    const user = userEvent.setup();
    await user.type(nameInput(), "Musical Match Saga");
    submit();
    expect(repoInput()).toHaveAttribute("aria-invalid", "true");

    await user.type(repoInput(), "https://github.com/owner/repo.git/");
    await user.type(descriptionInput(), "A music game");
    await user.click(codeCheckbox());
    await user.click(guidelinesCheckbox());
    submit();

    expect(document.querySelector("[aria-invalid]")).toBeNull();
    expect(repoInput()).toHaveValue("https://github.com/owner/repo");
  });
});

describe("cleanRepoUrl", () => {
  it.each([
    "https://github.com/owner/repo",
    "https://github.com/owner/repo/",
    "https://github.com/owner/repo.git",
    " https://github.com/owner/repo.git/ ",
  ])("accepts %j", (value) => {
    expect(cleanRepoUrl(value)).toBe("https://github.com/owner/repo");
  });

  it.each([
    "",
    "https://github.com/owner",
    "https://github.com/owner/.git",
    "https://github.com/owner/repo/issues",
    "https://github.com/owner/repo?tab=readme",
    "http://github.com/owner/repo",
    "https://github.com.example.com/owner/repo",
    "https://gitlab.com/owner/repo",
  ])("refuses %j", (value) => {
    expect(cleanRepoUrl(value)).toBeUndefined();
  });
});
