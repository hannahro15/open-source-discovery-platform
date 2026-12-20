import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectDetails } from "@/components/ProjectDetails";
import { getProjectBySlug, getProjectPath, getProjects } from "@/lib/projects";
import { sharedOpenGraph } from "@/lib/site";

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

function ProjectDetailsSkeleton() {
  return (
    <div role="status" className="min-h-110 max-w-2xl sm:min-h-96">
      <span className="sr-only">Loading project details…</span>
      <div aria-hidden="true" className="space-y-4">
        <div className="h-5 w-52 rounded bg-black/10" />
        <div className="h-9 w-4/5 max-w-sm rounded bg-black/10" />
        <div className="h-6 w-32 rounded bg-black/10" />
        <div className="space-y-2">
          <div className="h-4 rounded bg-black/10" />
          <div className="h-4 w-3/4 rounded bg-black/10" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <div className="page text-left">
      <Suspense fallback={<ProjectDetailsSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </div>
  );
}
