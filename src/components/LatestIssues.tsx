"use client";

import { MessageSquare } from "lucide-react";
import Link from "next/link";
import { route } from "@/routes.generated";
import { NewTabLink } from "@/components/NewTabLink";
import { RelativeDate } from "@/components/RelativeDate";
import { useReveal } from "@/hooks/use-reveal";
import type { LatestIssue } from "@/lib/github";
import { getProjectPath } from "@/lib/projectHelpers";

export const headingClassName =
  "m-0 scroll-mt-8 text-center text-[min(2rem,10vw)] font-semibold text-heading";

const linkClassName =
  "rounded underline-offset-4 hover:text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

function IssueOpenIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
      <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
    </svg>
  );
}

export function LatestIssues({
  issues,
  projectCount,
}: {
  issues: readonly LatestIssue[];
  projectCount: number;
}) {
  const { ref, state } = useReveal();

  if (issues.length === 0) return null;

  return (
    <section
      ref={ref}
      data-state={state}
      aria-labelledby="latest-issues"
      className="w-full text-center wrap-anywhere"
    >
      <h2 id="latest-issues" className={`${headingClassName} hw-rise`}>
        Latest good first issues
      </h2>
      <p className="hw-rise mt-2 text-muted">
        New beginner issues that nobody is assigned to yet
      </p>

      <div className="hw-rise my-8 overflow-hidden rounded-xl border border-border bg-card text-left">
        <ul role="list" className="list-none divide-y divide-border">
          {issues.map(
            ({
              project,
              title,
              url,
              createdAt,
              number,
              author,
              comments = 0,
              labels = [],
            }) => (
              <li
                key={url}
                className="flex gap-3 px-4 py-3"
              >
                <IssueOpenIcon className="mt-1 size-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="leading-snug">
                    <NewTabLink
                      href={url}
                      className={`${linkClassName} font-semibold text-heading`}
                    >
                      {title}
                    </NewTabLink>
                  </p>
                  {labels.length > 0 && (
                    <ul
                      role="list"
                      aria-label="Labels"
                      className="mt-1.5 flex list-none flex-wrap gap-1.5"
                    >
                      {labels.map((label) => (
                        <li
                          key={label.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-xs text-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full"
                            style={{ backgroundColor: `#${label.color}` }}
                          />
                          {label.name}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-muted">
                    <Link
                      href={getProjectPath(project)}
                      className={linkClassName}
                    >
                      {project.name}
                    </Link>
                    <span aria-hidden="true">·</span>
                    {number ? (
                      <>
                        <span>#{number}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    ) : null}
                    <RelativeDate date={createdAt} prefix="Opened " />
                    {author ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>by {author}</span>
                      </>
                    ) : null}
                  </p>
                </div>
                {comments > 0 && (
                  <span className="flex shrink-0 items-center gap-1 self-start text-xs text-muted">
                    <MessageSquare aria-hidden="true" className="size-4" />
                    {comments}
                    <span className="sr-only">
                      {comments === 1 ? "comment" : "comments"}
                    </span>
                  </span>
                )}
              </li>
            ),
          )}
        </ul>
      </div>

      <Link href={route("projects")} className="link">
        See all {projectCount} projects
      </Link>
    </section>
  );
}
