import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

const description =
  "A short step-by-step guide to making your first open source contribution, key GitHub terms, and helpful resources.";

export const metadata: Metadata = {
  title: "New to open source?",
  description,
  alternates: { canonical: "/new-to-open-source", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/new-to-open-source",
    title: "New to open source?",
    description,
  },
};

const steps = [
  {
    title: "Pick a project",
    detail:
      "Choose a project that interests you and read its README, contributing guide and Code of Conduct before making any changes.",
  },
  {
    title: "Find an issue and ask to work on it",
    detail:
      "Look for an open issue labelled good first issue or help wanted, and leave a comment asking to be assigned.",
  },
  {
    title: "Wait to be assigned",
    detail:
      "Hold off on writing code until the maintainer assigns the issue to you, so two people don't duplicate the same work.",
  },
  {
    title: "Fork, branch and open a pull request",
    detail:
      "Fork the repository, create a new branch for your change, and open a pull request that links the issue when you're ready.",
  },
  {
    title: "Be patient and kind",
    detail:
      "Maintainers are often volunteers reviewing in their spare time. Expect questions or suggestions—they're a normal part of the process.",
  },
];

const terms = [
  {
    term: "Repository",
    definition:
      "The project's folder on GitHub, with its files and their history.",
  },
  {
    term: "Issue",
    definition: "A note about a bug, an idea or a job that needs doing.",
  },
  {
    term: "Fork",
    definition: "Your own copy of someone else's repository.",
  },
  {
    term: "Branch",
    definition: "A separate version of the files where you make your change.",
  },
  {
    term: "Pull request",
    definition:
      "A request to add your change to the project, which the maintainer reviews.",
  },
];

export default function NewToOpenSourcePage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>New to open source?</h1>
        <p className="mb-8">
          Follow these five steps to go from browsing projects to opening your
          first pull request.
        </p>
      </div>

      <section className="mx-auto max-w-3xl">
        <h2 className="mt-0">How to make your first contribution</h2>
        <div className="rounded-lg border border-black/10 bg-white px-6">
          <ol className="divide-y divide-black/10">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4 py-5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-zinc-700">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl">
        <h2>Words you&apos;ll see</h2>
        <div className="rounded-lg border border-black/10 bg-white px-6">
          <dl className="divide-y divide-black/10">
            {terms.map(({ term, definition }) => (
              <div key={term} className="py-4">
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-1 text-zinc-700">{definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-3xl">
        <h2>Further reading</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <a
              className="link"
              href="https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project"
            >
              GitHub Docs: Contributing to a project
            </a>
          </li>
          <li>
            <a
              className="link"
              href="https://opensource.guide/how-to-contribute/"
            >
              Open Source Guides: How to Contribute to Open Source
            </a>
          </li>
          <li>
            <a
              className="link"
              href="https://github.com/firstcontributions/first-contributions"
            >
              First Contributions repository
            </a>
          </li>
        </ul>
        <p className="mt-6">
          Ready to find a project?{" "}
          <Link className="link" href="/projects">
            Browse listed projects
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
