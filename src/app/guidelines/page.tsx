import type { Metadata } from "next";
import Link from "next/link";
import { listingIssueUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "What can be listed",
};
export default function Guidelines() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>What can be listed</h1>
        <p>
          Anyone can submit an open source project. These rules keep the site
          useful for the people looking for a project to help with.
        </p>
      </div>

      <h2>A project needs</h2>
      <ul>
        <li>A public GitHub repository.</li>
        <li>An open source licence.</li>
        <li>
          A contributing guide (for example a <code>CONTRIBUTING.md</code>{" "}
          file).
        </li>
        <li>A Code of Conduct.</li>
        <li>
          At least one open issue labelled <code>good first issue</code> or{" "}
          <code>help wanted</code>.
        </li>
        <li>
          Recent activity: a commit, or a reply to an issue, in the last 3
          months.
        </li>
        <li>
          To be a real project: something with code, not a placeholder or an
          empty demo.
        </li>
        <li>No spam, malware or harmful content.</li>
      </ul>
      <p>
        These requirements are checked when a project is listed, alongside the
        star guide below.
      </p>

      <h2>Smaller projects only</h2>
      <p>
        This site is for smaller, lesser-known projects. Large, well-known
        projects (for example programming languages, major frameworks, or
        projects run by big companies or foundations) aren&apos;t listed,
        because they already get plenty of attention.
      </p>
      <p>
        The site owner decides case by case, using usually under 500 stars as a
        rough guide rather than a hard rule. The guide is checked when a project
        is listed: a listed project that grows past 500 stars stays listed.
      </p>

      <h2>How to submit</h2>
      <p>
        Use the{" "}
        <Link className="link" href="/submit-project">
          Submit a project
        </Link>{" "}
        page. You don&apos;t have to be the maintainer, but if you&apos;re not,
        please check with them first if you can. The site owner reviews each
        submission and adds the ones that meet these guidelines. Not every
        submission is listed, and there&apos;s no reply for ones that
        aren&apos;t. The site owner may shorten or tidy a description before
        listing it, and may tidy the topics too.
      </p>

      <h2>Changes, removal and reporting</h2>
      <p>
        Maintainers can ask for their listing to be changed or removed,
        including a change to its description, by{" "}
        <a className="link" href={listingIssueUrl}>
          opening a GitHub issue
        </a>
        , saying which project and what should change.
      </p>
      <p>
        Anyone can report a project that breaks these rules by{" "}
        <a className="link" href={listingIssueUrl}>
          opening a GitHub issue
        </a>
        , saying which project and which rule it breaks.
      </p>

      <h2>If a project breaks these rules</h2>
      <p>
        It is removed from the site. Its maintainer can{" "}
        <a className="link" href={listingIssueUrl}>
          open a GitHub issue
        </a>{" "}
        to ask what happened and what would need to change before it can be
        listed again.
      </p>

      <h2>Not an endorsement</h2>
      <p>
        Being listed doesn&apos;t mean the site endorses a project. Read a
        project&apos;s own Code of Conduct and contributing guide before taking
        part.
      </p>
    </div>
  );
}
