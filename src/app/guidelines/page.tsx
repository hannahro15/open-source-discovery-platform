import type { Metadata } from "next";
import Link from "next/link";
import { repoUrl } from "@/lib/site";

const newIssueUrl = `${repoUrl}/issues/new`;

export const metadata: Metadata = {
  title: "What can be listed",
};
export default function Guidelines() {
  return (
    <div>
      <h1>What can be listed</h1>
      <p>
        Anyone can submit an open source project. These rules keep the site
        useful for the people looking for a project to help with.
      </p>

      <h2>A project needs</h2>
      <ul>
        <li>A public GitHub repository.</li>
        <li>An open source licence.</li>
        <li>
          To be a real project: something with code, not a placeholder or an
          empty demo.
        </li>
        <li>No spam, malware or harmful content.</li>
      </ul>

      <h2>Smaller projects only</h2>
      <p>
        This site is for smaller, lesser-known projects. Large, well-known
        projects (for example programming languages, major frameworks, or
        projects run by big companies or foundations) aren&apos;t listed,
        because they already get plenty of attention.
      </p>
      <p>
        The site owner decides case by case, using usually under 1,000 stars as
        a rough guide rather than a hard rule.
      </p>

      <h2>How to submit</h2>
      <p>
        Use the <Link className="link" href="/submit-project">Submit a project</Link> page. The
        site owner reviews each submission and adds the ones that meet these
        guidelines. Not every submission is listed, and there&apos;s no reply
        for ones that aren&apos;t.
      </p>

      <h2>Changes, removal and reporting</h2>
      <p>
        Maintainers can ask for their listing to be changed or removed by{" "}
        <a className="link" href={newIssueUrl}>
          opening a GitHub issue
        </a>
        , saying which project and what should change.
      </p>
      <p>
        Anyone can report a project that breaks these rules by{" "}
        <a className="link" href={newIssueUrl}>
          opening a GitHub issue
        </a>
        , saying which project and which rule it breaks.
      </p>

      <h2>If a project breaks these rules</h2>
      <p>
        It is removed from the site. The owner can{" "}
        <a className="link" href={newIssueUrl}>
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
