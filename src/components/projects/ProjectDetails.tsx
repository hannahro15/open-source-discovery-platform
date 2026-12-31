import { BeforeYouStart } from "@/components/projects/BeforeYouStart";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelativeDate } from "@/components/RelativeDate";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectTags } from "@/components/projects/ProjectTags";
import { getProjectGuides, withGitHubDetails } from "@/lib/github";
import {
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
  const [project, guides] = await Promise.all([
    withGitHubDetails(listed),
    getProjectGuides(listed.repoUrl),
  ]);

  const { owner } = getRepoDetails(project.repoUrl);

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
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
          <BeforeYouStart project={project} guides={guides} />
        </div>

        <aside
          aria-label="At a glance"
          className="w-full shrink-0 rounded-lg border border-black/10 bg-white p-5 shadow-sm sm:w-[260px]"
        >
          <h2 className="mt-0 mb-3 text-base font-semibold">At a glance</h2>
          <dl className="divide-y divide-black/10 text-sm">
            {project.licence ? (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                <dt className="text-black/70">Licence</dt>
                <dd className="font-medium text-black">{project.licence}</dd>
              </div>
            ) : null}
            {project.lastUpdated ? (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                <dt className="text-black/70">Last updated</dt>
                <dd className="font-medium text-black">
                  <RelativeDate date={project.lastUpdated} prefix="" />
                </dd>
              </div>
            ) : null}
            {project.addedOn ? (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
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
