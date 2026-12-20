import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatDate,
  getIssuesUrl,
  getProjectBySlug,
  getProjectPath,
  getProjects,
  getRepoDetails,
} from "@/lib/projects";
import { ProjectTags } from "@/components/ProjectTags";
import { sharedOpenGraph, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const path = getProjectPath(project);

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      url: path,
      title: project.name,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { owner } = getRepoDetails(project.repoUrl);
  const addedDate = formatDate(project.addedOn);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.name,
        item: `${siteUrl}${getProjectPath(project)}`,
      },
    ],
  };

  return (
    <div className="page text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/projects" className="link">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{project.name}</li>
        </ol>
      </nav>
      <h1>{project.name}</h1>
      {owner ? <p className="text-black/70">By {owner}</p> : null}
      <p className="mt-4 max-w-2xl leading-relaxed">{project.description}</p>
      <ProjectTags project={project} />
      <p className="mt-4 text-sm text-black/70">
        <time dateTime={project.addedOn}>Added {addedDate}</time>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link font-medium"
        >
          View<span className="sr-only"> {project.name}</span> on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={getIssuesUrl(project)}
          target="_blank"
          rel="noopener noreferrer"
          className="link font-medium"
        >
          Good first issues
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
