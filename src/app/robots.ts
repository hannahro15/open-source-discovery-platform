import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = "https://open-source-discovery-platform.example.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/signin", "/signup", "/account"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
