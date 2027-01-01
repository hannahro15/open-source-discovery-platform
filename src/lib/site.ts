import { route } from "@/routes.generated";

export const siteName = "Open Source Discovery Platform";
export const siteNameShort = "OSDP"; // Open Source Discovery Platform

export const siteDescription =
  "Find small open source projects looking for contributors. Anyone can submit a project, and each one is reviewed before it is listed.";

export const repoUrl =
  "https://github.com/hannahro15/open-source-discovery-platform";

export const maintainerUrl = "https://github.com/hannahro15";

export const contributingGuideUrl = `${repoUrl}/blob/main/CONTRIBUTING.md`;

export const goodFirstIssuesUrl =
  `${repoUrl}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`;

export const listingIssueUrl = `${repoUrl}/issues/new?template=listing.yml`;

export const siteUrl = "https://open-source-discovery-platform.vercel.app";

// For pages with their own `opengraph-image` file, which Next.js ignores when
// `openGraph` sets `images`.
export const openGraphWithoutImage = {
  siteName,
  locale: "en_GB",
  type: "website",
} as const;

// A page's `openGraph` replaces the layout's whole object, so pages spread
// these shared fields into their own `openGraph`.
export const sharedOpenGraph = {
  ...openGraphWithoutImage,
  images: {
    url: route("opengraph-image"),
    width: 1200,
    height: 630,
    alt: siteName,
  },
} as const;

// A page's `alternates` replaces the layout's whole object, so pages that
// set their own canonical spread this in to keep the feed link.
export const feedAlternates = {
  types: {
    "application/rss+xml": [
      {
        url: route("feed"),
        title: `${siteName} RSS Feed`,
      },
    ],
  },
};

export const navLinks = [
  { href: route("home"), label: "Home" },
  { href: route("projects"), label: "Projects" },
  { href: route("faq"), label: "FAQ" },
] as const;
