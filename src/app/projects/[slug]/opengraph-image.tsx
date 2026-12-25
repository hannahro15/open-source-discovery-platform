import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { siteDescription, siteName } from "@/lib/site";
import {
  OpenGraphImageLayout,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og";
import { ogFonts, ogLogoSrc } from "@/lib/og-assets";

export const alt = `A project listed on ${siteName}`;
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

  return new ImageResponse(
    <OpenGraphImageLayout
      eyebrow={siteName}
      logoSrc={ogLogoSrc}
      title={project?.name ?? siteName}
      description={project?.description ?? siteDescription}
    />,
    { ...size, fonts: ogFonts },
  );
}