import { ImageResponse } from "next/og";
import { siteDescription, siteName } from "@/lib/site";
import {
  OpenGraphImageLayout,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og";
import { ogFonts, ogLogoSrc } from "@/lib/og-assets";

export const alt = siteName;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpenGraphImage() {
  return new ImageResponse(
    <OpenGraphImageLayout
      title={siteName}
      description={siteDescription}
      logoSrc={ogLogoSrc}
    />,
    { ...size, fonts: ogFonts },
  );
}
