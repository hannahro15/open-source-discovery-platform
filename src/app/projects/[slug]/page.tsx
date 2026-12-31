import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { ogImageSize } from "@/lib/og";
import {
  getProjectBySlug,
  getProjectPath,
  getProjects,
  getProjectSearchDescription,
} from "@/lib/projects";
import { feedAlternates, openGraphWithoutImage, siteName } from "@/lib/site";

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
  // Absolute, so the layout doesn't add the site name and push the longest
  // title past what search results show. The page's h1 stays the name alone.
  const title = `Contribute to ${project.name}`;
  const description = getProjectSearchDescription(project);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, ...feedAlternates },
    openGraph: {
      ...openGraphWithoutImage,
      url: path,
      title,
      description,
      // Point at this segment's opengraph-image file by address, so the alt
      // text can name the project while the image is still made at build time.
      images: {
        url: `${path}/opengraph-image`,
        ...ogImageSize,
        alt: `${project.name}, listed on ${siteName}`,
      },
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
