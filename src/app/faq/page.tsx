import type { Metadata } from "next";
import Link from "next/link";
import { NewTabLink } from "@/components/NewTabLink";
import {
  contributingGuideUrl,
  feedAlternates,
  goodFirstIssuesUrl,
  listingIssueUrl,
  maintainerUrl,
  repoUrl,
  sharedOpenGraph,
} from "@/lib/site";
import { route } from "@/routes.generated";

const description =
  "Short answers to common questions about Open Source Discovery Platform, listing a project, contributing and getting in touch.";

export const metadata: Metadata = {
  title: "FAQ",
  description,
  alternates: { canonical: "/faq", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/faq",
    title: "FAQ",
    description,
  },
};

export default function FaqPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>FAQ</h1>
        <p>
          Quick answers about this site, listing a project and contributing.
        </p>
      </div>

      <div className="mx-auto max-w-2xl divide-y divide-border rounded-lg border border-border bg-card px-6">
        <section className="py-6">
          <h2 className="mt-0">What is this site?</h2>
          <p>
            A directory that connects small open source projects with people
            looking to contribute. Read more in{" "}
            <Link className="link" href="/#why-this-exists">
              Why this site exists
            </Link>{" "}
            on the home page.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Is it free?</h2>
          <p>
            Yes, for contributors and for the projects listed. There are no ads
            or tracking.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">What projects can be listed?</h2>
          <p>
            Small, public open source projects with a licence and a contributing
            guide. See the full rules on{" "}
            <Link className="link" href="/guidelines">
              What can be listed
            </Link>
            .
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Why only small projects?</h2>
          <p>
            Large, well-known projects already get plenty of attention. Under
            500 stars is a rough guide, not a hard rule.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Are listed projects checked?</h2>
          <p>
            Yes, each one is reviewed before it&apos;s listed. A listing
            isn&apos;t an endorsement, so read a project&apos;s own guides
            before you take part.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">How do I list my project?</h2>
          <p>
            Send in your repository details using the{" "}
            <Link className="link" href={route("projects.submit")}>
              Submit a project
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Will I hear back after submitting?</h2>
          <p>
            There isn&apos;t a reply to every submission, but reviews usually
            take about a week. If your project is accepted, you&apos;ll see it
            on the projects page. If it hasn&apos;t appeared by then, it
            probably wasn&apos;t accepted this time.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">How do I change, remove or report a listing?</h2>
          <p>
            <NewTabLink className="link" href={listingIssueUrl}>
              Open a GitHub listing issue
            </NewTabLink>
            , saying which project it is and what should change, or which rule
            it breaks.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Do I need to be a coder?</h2>
          <p>
            No. Some projects also need help with things like documentation,
            design, accessibility and testing.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">
            I&apos;m new to open source. Where do I start?
          </h2>
          <p>
            Read{" "}
            <Link className="link" href={route("first-pr")}>
              New to open source?
            </Link>
            , then browse the{" "}
            <Link className="link" href="/projects">
              projects page
            </Link>{" "}
            and look for repositories with open <code>good first issue</code> or{" "}
            <code>help wanted</code> issues.
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">Can I help build this site?</h2>
          <p>
            Yes! Read the{" "}
            <NewTabLink className="link" href={contributingGuideUrl}>
              contributing guide
            </NewTabLink>{" "}
            and pick one of the site&apos;s{" "}
            <NewTabLink className="link" href={goodFirstIssuesUrl}>
              good first issues
            </NewTabLink>
            .
          </p>
        </section>

        <section className="py-6">
          <h2 className="mt-0">How do I get in touch?</h2>
          <p>
            <NewTabLink className="link" href={`${repoUrl}/issues/new/choose`}>
              Open an issue in the site&apos;s GitHub repository
            </NewTabLink>
            . Without a GitHub account, go to{" "}
            <NewTabLink className="link" href={maintainerUrl}>
              github.com/hannahro15
            </NewTabLink>
            , which links to LinkedIn.
          </p>
        </section>
      </div>

      <section
        id="support"
        className="mx-auto mt-8 max-w-2xl rounded-lg border border-border bg-card p-6"
      >
        <h2 className="mt-0">Support hannahro15&apos;s open source work</h2>
        <p className="mb-3">
          Open Source Discovery Platform is free, with no ads or tracking.
          It&apos;s run by one person, hannahro15, the site owner, in their
          spare time. If it&apos;s helped you, you can sponsor hannahro15 on
          GitHub. Sponsorship supports the time hannahro15 spends on all their
          open source work, not just this project.
        </p>
        <p className="mb-4">
          Sponsoring doesn&apos;t affect which projects are listed.
        </p>
        <NewTabLink className="btn" href="https://github.com/sponsors/hannahro15">
          Sponsor hannahro15
        </NewTabLink>
      </section>
    </div>
  );
}
