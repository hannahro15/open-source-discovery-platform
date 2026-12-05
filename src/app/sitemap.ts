import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://open-source-discovery-platform.example.com";
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/guidelines`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
