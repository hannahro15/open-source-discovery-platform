import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { helpTypeLabels } from "@/lib/listingRules";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { siteName } from "@/lib/site";
import {
  OpenGraphImageLayout,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og";
import { ogFonts, ogLogoSrc } from "@/lib/og-assets";

// No `alt` export here: the page's generateMetadata sets openGraph.images
// with alt text naming the project, which overrides this file's metadata.
export const size = ogImageSize;
export const contentType = ogImageContentType;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return new ImageResponse(
    <OpenGraphImageLayout
      eyebrow={siteName}
      logoSrc={ogLogoSrc}
      title={project.name}
      description={project.description}
      tags={project.helpTypes.map((h) => helpTypeLabels[h])}
    />,
    { ...size, fonts: ogFonts },
  );
}
