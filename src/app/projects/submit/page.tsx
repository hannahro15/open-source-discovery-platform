import type { Metadata } from "next";
import Link from "next/link";
import { route } from "@/routes.generated";
import { ListingRequirements } from "@/components/submit/ListingRequirements";
import { SubmitProjectForm } from "@/components/submit/SubmitProjectForm";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

const description =
  "Submit a small open source project to find contributors. See what the form asks for, how projects are reviewed and what happens after you submit.";

export const metadata: Metadata = {
  title: "Submit a project",
  description,
  alternates: { canonical: route("projects.submit"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("projects.submit"),
    title: "Submit a project",
    description,
  },
};

export default function SubmitProject() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Submit a project</h1>
        <p>
          Please check{" "}
          <Link href={route("guidelines")} className="link">
            what can be listed
          </Link>{" "}
          before you submit. You don&apos;t have to be the maintainer, but if
          you&apos;re not, please check with them first if you can.
        </p>
      </div>

      <div className="mx-auto">
        <div className="mb-8 rounded-xl border border-filter-bar-border bg-filter-bar px-5 py-4 text-center text-foreground">
          <p className="m-0">
            <strong>Submissions aren&apos;t open yet.</strong> You can look at
            the form now to see what it asks for.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)]">
          <aside className="rounded-xl border border-border p-6 text-sm text-muted lg:order-last">
            <ListingRequirements />
          </aside>
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <SubmitProjectForm />
          </div>
        </div>
      </div>
    </div>
  );
}
