import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-14T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: LAST_MODIFIED },
    { url: `${siteUrl}/projects`, lastModified: LAST_MODIFIED },
    { url: `${siteUrl}/guidelines`, lastModified: LAST_MODIFIED },
  ];
}
