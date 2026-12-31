import { JsonLd } from "@/components/JsonLd";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelativeDate } from "@/components/RelativeDate";
import { ProjectTags } from "@/components/projects/ProjectTags";
import { withGitHubDetails } from "@/lib/github";
import {
  getIssuesUrl,
  getProjectBySlug,
  getProjectPath,
  getProjectStructuredData,
  getRepoDetails,
} from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export async function ProjectDetails({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const listed = getProjectBySlug(slug);
  if (!listed) {
    notFound();
  }
  const project = await withGitHubDetails(listed);

  const { owner } = getRepoDetails(project.repoUrl);
  const helpWantedUrl = `${project.repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22`;

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${siteUrl}${getProjectPath(project)}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...getProjectStructuredData(project),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href="/projects" className="link">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{project.name}</li>
        </ol>
      </nav>
      <div className="flex flex-wrap items-start gap-8">
        <div className="min-w-0 flex-1 basis-80">
          <h1>{project.name}</h1>
          {owner ? <p className="text-black/70">By {owner}</p> : null}
          <p className="mt-4 max-w-2xl leading-relaxed">
            {project.description}
          </p>
          <ProjectTags project={project} />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={getIssuesUrl(project)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-teal-700 bg-white px-4 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Good first issues
              <span className="sr-only">
                {" "}
                for {project.name} (opens in a new tab)
              </span>
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={helpWantedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1 font-medium"
            >
              Help wanted
              <span className="sr-only">
                {" "}
                for {project.name} (opens in a new tab)
              </span>
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1 font-medium"
            >
              View<span className="sr-only"> {project.name}</span> on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-label="At a glance"
          className="w-full shrink-0 rounded-lg border border-black/10 bg-white p-5 shadow-sm sm:w-[260px]"
        >
          <h2 className="mt-0 mb-3 text-base font-semibold">At a glance</h2>
          <dl className="divide-y divide-black/10 text-sm">
            {project.licence ? (
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-black/70">Licence</dt>
                <dd className="font-medium text-black">{project.licence}</dd>
              </div>
            ) : null}
            {project.lastUpdated ? (
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-black/70">Last updated</dt>
                <dd className="font-medium text-black">
                  <RelativeDate date={project.lastUpdated} prefix="" />
                </dd>
              </div>
            ) : null}
            {project.addedOn ? (
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-black/70">Added</dt>
                <dd className="font-medium text-black">
                  <RelativeDate date={project.addedOn} prefix="" />
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>
      </div>
    </>
  );
}
