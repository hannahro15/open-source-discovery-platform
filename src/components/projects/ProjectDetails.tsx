import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProjectLinks } from "@/components/ProjectLinks";
import { BeforeYouStart } from "@/components/projects/BeforeYouStart";
import { ProjectTags } from "@/components/projects/ProjectTags";
import { RelativeDate } from "@/components/RelativeDate";
import { route } from "@/routes.generated";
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
        item: `${siteUrl}${route("home")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}${route("projects")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${siteUrl}${getProjectPath(project)}`,
      },
    ],
  };

  const facts = [
    { label: "Licence", value: project.licence },
    {
      label: "Last updated",
      value: project.lastUpdated ? (
        <RelativeDate date={project.lastUpdated} prefix="" />
      ) : null,
    },
    {
      label: "Added",
      value: project.addedOn ? (
        <RelativeDate date={project.addedOn} prefix="" />
      ) : null,
    },
  ].filter(({ value }) => value);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...getProjectStructuredData(project),
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={route("home")} className="link">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-muted">
            ›
          </li>
          <li>
            <Link href={route("projects")} className="link">
              Projects
            </Link>
          </li>
          <li aria-hidden="true" className="text-muted">
            ›
          </li>
          <li aria-current="page" className="text-muted">
            {project.name}
          </li>
        </ol>
      </nav>

      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <div className="min-w-0">
          <h1 className="m-0 text-3xl font-bold tracking-tight text-balance text-heading sm:text-4xl">
            {project.name}
          </h1>
          {owner ? <p className="mt-2 text-muted">By {owner}</p> : null}
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
            {project.description}
          </p>
          <div className="mt-2">
            <ProjectTags project={project} />
          </div>
          <div className="mt-8 border-y border-border py-5">
            <ProjectLinks project={project} />
          </div>
        </div>

        <aside
          aria-label="At a glance"
          className="rounded-xl border border-border bg-card p-5 shadow-sm md:sticky md:top-8"
        >
          <h2 className="m-0 text-base font-semibold text-heading">
            At a glance
          </h2>
          <dl className="mt-2 divide-y divide-border text-sm">
            {facts.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <BeforeYouStart project={project} guides={guides} />
      </div>
    </>
  );
}
