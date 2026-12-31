"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  cleanRepoUrl,
  helpTypeLabels,
  helpTypes,
  maxProjectDescriptionLength,
  maxProjectNameLength,
} from "@/lib/listingRules";

type FieldName =
  "name" | "repoUrl" | "description" | "helpTypes" | "guidelines";

type FieldErrors = Partial<Record<FieldName, string>>;

const focusClassName =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const controlClassName = `w-full rounded border border-filter-control-border bg-white p-2 ${focusClassName}`;

const checkboxClassName = `size-5 shrink-0 ${focusClassName}`;

const helpClassName = "text-sm text-black/70";

function getErrors(data: FormData): FieldErrors {
  const text = (field: FieldName) => String(data.get(field) ?? "").trim();
  const errors: FieldErrors = {};

  const name = text("name");
  if (!name) {
    errors.name = "Enter the project's name.";
  } else if (name.length > maxProjectNameLength) {
    errors.name = `The name can have up to ${maxProjectNameLength} characters. This one has ${name.length}.`;
  }

  if (!text("repoUrl")) {
    errors.repoUrl = "Enter the link to the project's GitHub repository.";
  } else if (!cleanRepoUrl(text("repoUrl"))) {
    errors.repoUrl =
      "The link must look like https://github.com/owner/repo, with nothing after the repository's name.";
  }

  const description = text("description");
  if (!description) {
    errors.description = "Enter a short description of the project.";
  } else if (description.length > maxProjectDescriptionLength) {
    errors.description = `The description can have up to ${maxProjectDescriptionLength} characters. This one has ${description.length}.`;
  }

  if (!data.has("helpTypes")) {
    errors.helpTypes = "Tick at least one kind of help.";
  }

  if (!data.has("guidelines")) {
    errors.guidelines =
      "Check that your project meets the listing rules, then tick this box.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm font-medium text-red-700">
      {message}
    </p>
  );
}

export function SubmitProjectForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [errors]);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const newErrors = getErrors(new FormData(form));
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const repoUrl = form.elements.namedItem("repoUrl") as HTMLInputElement;
    repoUrl.value = cleanRepoUrl(repoUrl.value) ?? repoUrl.value;
  }

  const describe = (field: FieldName, ...ids: string[]) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby":
      [...ids, ...(errors[field] ? [`${field}-error`] : [])].join(" ") ||
      undefined,
  });

  return (
    // "post" keeps the values out of the address bar if the form is sent
    // before its JavaScript has loaded.
    <form
      ref={formRef}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Submit a project"
      className="flex max-w-lg flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="font-bold">
          Project name
        </label>
        <p id="name-help" className={helpClassName}>
          Up to {maxProjectNameLength} characters.
        </p>
        <input
          id="name"
          type="text"
          name="name"
          required
          autoComplete="off"
          className={controlClassName}
          {...describe("name", "name-help")}
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="repoUrl" className="font-bold">
          GitHub repository link
        </label>
        <p id="repoUrl-help" className={helpClassName}>
          For example: https://github.com/owner/repo
        </p>
        <input
          id="repoUrl"
          type="url"
          name="repoUrl"
          required
          autoComplete="off"
          className={controlClassName}
          {...describe("repoUrl", "repoUrl-help")}
        />
        <FieldError id="repoUrl-error" message={errors.repoUrl} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="font-bold">
          Project description
        </label>
        <p id="description-help" className={helpClassName}>
          What the project does, in up to {maxProjectDescriptionLength}{" "}
          characters. It&apos;s shown on the project card.
        </p>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          autoComplete="off"
          className={controlClassName}
          {...describe("description", "description-help")}
        />
        <FieldError id="description-error" message={errors.description} />
      </div>

      <fieldset
        aria-describedby="helpTypes-help"
        className="flex flex-col gap-1.5"
      >
        <legend className="mb-1.5 font-bold">
          What kind of help does the project need?
        </legend>
        <p id="helpTypes-help" className={helpClassName}>
          Tick at least one.
        </p>
        {helpTypes.map((helpType) => (
          <label
            key={helpType}
            className="flex min-h-11 items-center gap-3 md:min-h-0"
          >
            <input
              type="checkbox"
              name="helpTypes"
              value={helpType}
              className={checkboxClassName}
              {...describe("helpTypes")}
            />
            {helpTypeLabels[helpType]}
          </label>
        ))}
        <FieldError id="helpTypes-error" message={errors.helpTypes} />
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="topics" className="font-bold">
          Topics (optional)
        </label>
        <p id="topics-help" className={helpClassName}>
          A few topics, separated by commas, for example: game, music,
          education.
        </p>
        <input
          id="topics"
          type="text"
          name="topics"
          autoComplete="off"
          aria-describedby="topics-help"
          className={controlClassName}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex min-h-11 items-center gap-3 md:min-h-0">
          <input
            id="guidelines"
            type="checkbox"
            name="guidelines"
            value="yes"
            required
            className={checkboxClassName}
            {...describe("guidelines")}
          />
          <label
            htmlFor="guidelines"
            className="flex-1 py-2.5 leading-snug md:py-0"
          >
            My project meets the{" "}
            <Link href="/guidelines" className="link">
              listing rules
            </Link>
          </label>
        </div>
        <FieldError id="guidelines-error" message={errors.guidelines} />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm">
          Read how your submission is handled in the{" "}
          <Link href="/privacy" className="link">
            privacy policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled
          aria-describedby="submission-status"
          className="w-full max-w-50 cursor-not-allowed rounded bg-gray-200 p-2 text-gray-700"
        >
          Submit
        </button>
        <p id="submission-status" className="text-sm">
          Submissions open soon.
        </p>
        <p className="text-sm">
          Each submission will be reviewed before it&apos;s listed, which
          usually takes about a week. If your project hasn&apos;t appeared by
          then, it probably wasn&apos;t accepted this time.
        </p>
      </div>
    </form>
  );
}
