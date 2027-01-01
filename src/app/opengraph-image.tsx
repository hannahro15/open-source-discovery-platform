import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";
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
      eyebrow={siteName}
      title="Find small open source projects that need contributors"
      highlight="contributors"
      description="Pick one you like and start with a good first issue."
      logoSrc={ogLogoSrc}
    />,
    { ...size, fonts: ogFonts },
  );
}
