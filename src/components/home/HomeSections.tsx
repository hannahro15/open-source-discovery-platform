"use client";

import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Button } from "@/components/shared/Button";
import { useReveal } from "@/hooks/use-reveal";
import type { LatestIssue } from "@/lib/github";
import { route } from "@/routes.generated";
import { headingClassName, LatestIssues } from "../LatestIssues";

const guides = [
  {
    title: "Looking to contribute?",
    steps: [
      "Browse the projects.",
      "Pick one that fits you.",
      "Find a good first issue and ask to be assigned.",
    ],
  },
  {
    title: "Have a project?",
    steps: [
      "Submit it with a short description.",
      "It's reviewed.",
      "It's listed on the projects page.",
    ],
  },
] as const;

const problems = [
  {
    title: "Small projects get overlooked",
    text: "The big, popular ones take most of the attention, even when a small project would welcome the help far more.",
  },
  {
    title: "Newcomers don’t know where to begin",
    text: "Popular projects can feel daunting, and it's hard to tell which ones have a good first task for someone new.",
  },
];

const cardClassName = "rounded-xl border border-border bg-card p-5 sm:p-7";

const delay = (step: number) => ({ "--step": step }) as CSSProperties;

function Reveal({
  children,
  ...props
}: ComponentProps<"section"> & { children: ReactNode }) {
  const { ref, state } = useReveal();

  return (
    <section {...props} ref={ref} data-state={state}>
      {children}
    </section>
  );
}

function Flag({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`hw-flag ${className}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="1" width="1" height="10" />
      <path d="M3 1h5v1h2v4H8V5H6v1H3z" />
    </svg>
  );
}

type HomeSectionsProps = {
  issues: readonly LatestIssue[];
  projectCount: number;
};

export function HomeSections({ issues, projectCount }: HomeSectionsProps) {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 px-6 py-12 wrap-anywhere text-foreground md:gap-16 md:py-16">
      <Reveal
        aria-labelledby="how-it-works"
        className={`${cardClassName} hw-rise`}
      >
        <h2 id="how-it-works" className={`${headingClassName} m-0`}>
          How it works
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {guides.map(({ title, steps }) => (
            <div
              key={title}
              className="min-w-0 rounded-xl bg-project-band p-5 sm:p-6"
            >
              <h3 className="text-xl font-semibold text-heading">{title}</h3>
              <ol role="list" className="mt-5 list-none space-y-4">
                {steps.map((step, index) => {
                  return (
                    <li key={step} className="flex min-w-0 items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 pt-1">{step}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm">
          <Link href={route("first-pr")} className="link">
            New to open source?
          </Link>
        </p>
      </Reveal>

      <Reveal
        id="why-this-exists"
        aria-labelledby="why-heading"
        className="scroll-mt-8 text-center"
      >
        <h2 id="why-heading" className={`${headingClassName} hw-rise`}>
          Why this site exists
        </h2>

        <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
          {problems.map(({ title, text }, index) => (
            <div
              key={title}
              style={delay(index + 1)}
              className={`${cardClassName} hw-rise`}
            >
              <h3 className="text-lg font-semibold text-heading">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>

        {/* Joins both problems into the answer below. */}
        <div
          aria-hidden="true"
          className="mx-[calc(25%-0.375rem)] hidden h-6 rounded-b-2xl border-x-2 border-b-2 border-primary md:block"
        />
        <span
          aria-hidden="true"
          className="hw-flow mx-auto block h-12 w-0.5 text-primary md:h-8"
        />

        <div
          style={delay(3)}
          className="hw-rise mx-auto max-w-2xl rounded-xl border-2 border-primary bg-primary/10 p-6"
        >
          <p className="text-lg leading-relaxed text-heading">
            This site brings the two together, so small projects find
            contributors and newcomers find somewhere friendly to start.
          </p>
        </div>
        <p className="mt-5 text-sm">
          <a href={route("feed")} className="link">
            Follow new projects with RSS
          </a>
        </p>
      </Reveal>

      <LatestIssues issues={issues} projectCount={projectCount} />

      <Reveal aria-labelledby="submit-heading" className="text-center">
        <div className="hw-rise flex flex-col items-center gap-6 rounded-xl border border-border bg-linear-to-br from-card via-card to-primary/20 px-6 py-10 md:flex-row md:px-10 md:text-left">
          <Flag className="size-12 shrink-0 text-primary" />
          <div className="min-w-0 md:flex-1">
            <h2
              id="submit-heading"
              className="m-0 text-2xl font-semibold text-heading"
            >
              Have a small project that needs help?
            </h2>
            <p className="mt-2 text-muted">
              Submit it with a short description.
            </p>
          </div>
          <Button
            isLink
            href={route("projects.submit")}
            variant="outline"
            className="w-full shrink-0 sm:w-auto"
          >
            Submit a project
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted">
          Got a question?{" "}
          <Link href={route("faq")} className="link">
            Read the FAQ
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}
