import type { Metadata } from "next";
import Link from "next/link";
import { ListingRequirements } from "@/components/submit/ListingRequirements";
import { SubmitProjectForm } from "@/components/submit/SubmitProjectForm";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

const description =
  "Submit a small open source project to find contributors. See what the form asks for, how projects are reviewed and what happens after you submit.";

export const metadata: Metadata = {
  description,
  alternates: { canonical: "/submit-project", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/submit-project",
    description,
  },
};

export default function SubmitProject() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Submit Project</h1>
        <div className="mx-auto max-w-3xl space-y-3">
          <p>
            Submissions aren&apos;t open yet. You can look at the form now to
            see what it asks for.
          </p>
          <p>
            Please check{" "}
            <Link href="/guidelines" className="link">
              what can be listed
            </Link>{" "}
            before you submit. You don&apos;t have to be the maintainer, but if
            you&apos;re not, please check with them first if you can.
          </p>
          <p>
            Each submission will be reviewed before it&apos;s listed, which
            usually takes about a week. If your project hasn&apos;t appeared by
            then, it probably wasn&apos;t accepted this time.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] md:gap-12">
        <div className="md:order-last [&_h2:first-child]:mt-0 [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-6">
          <ListingRequirements />
        </div>
        <SubmitProjectForm />
      </div>
    </div>
  );
}
