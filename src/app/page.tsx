import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  feedAlternates,
  sharedOpenGraph,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";

const title = "Open Source Discovery Platform: projects that need help";
const description =
  "Find small open source projects looking for contributors, with good first issues to start on. Browse by language, topic and the kind of help they need.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/",
    title,
    description,
  },
};

export default function Home() {
  return (
    <div className="page max-md:px-[24px]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteName,
          url: siteUrl,
          description: siteDescription,
        }}
      />
      <div className="page-header">
        <h1 className="max-md:text-xl">
          Find small open source projects that need contributors
        </h1>
        <p>
          Anyone can submit a project. Each one is reviewed before it&apos;s
          listed.
        </p>
      </div>
      <div className="mb-10 flex flex-wrap justify-center gap-4">
        <Link href="/projects" className="btn max-w-max grow basis-28">
          Browse projects
        </Link>
        <Link href="/submit-project" className="btn max-w-max grow basis-28">
          Submit a project
        </Link>
      </div>
      <div className="mx-auto max-w-sm">
        <h2 className="text-center">How it works</h2>
        <ol className="mb-4 list-inside list-decimal space-y-2 text-left">
          <li>Submit your project with a short description.</li>
          <li>Your submission is reviewed.</li>
          <li>Your project is listed on the projects page.</li>
        </ol>
        <p className="mb-4 text-center text-sm">
          <Link href="/new-to-open-source" className="link">
            New to open source?
          </Link>
        </p>
      </div>
      <section id="why-this-exists" className="mx-auto max-w-2xl text-left">
        <h2>Why this exists</h2>
        <p className="mb-4">
          Small open source projects often struggle to get noticed, because the
          big, popular ones take most of the attention. At the same time, people
          who want to start contributing often don&apos;t know where to begin.
          This site brings the two together, so small projects find contributors
          and newcomers find somewhere friendly to start.
        </p>
        <p className="mb-4">Have a small project that needs help?</p>
        <Link href="/submit-project" className="btn">
          Submit a project
        </Link>
        <p className="mt-4">
          <Link href="/feed.xml" className="underline">
            Follow new projects with RSS
          </Link>
        </p>
        <p className="mt-4">
          Got a question?{" "}
          <Link href="/faq" className="link">
            Read the FAQ
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
