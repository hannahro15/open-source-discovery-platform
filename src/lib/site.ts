export const siteName = "Open Source Discovery Platform";

export const siteDescription =
  "Find small open source projects looking for contributors. Anyone can submit a project, and each one is reviewed before it is listed.";

export const repoUrl =
  "https://github.com/hannahro15/open-source-discovery-platform";

export const listingIssueUrl = `${repoUrl}/issues/new?template=listing.yml`;

export const siteUrl = "https://open-source-discovery-platform.vercel.app";

// A page's `openGraph` replaces the layout's whole object, so pages spread
// these shared fields into their own `openGraph`.
export const sharedOpenGraph = {
  siteName,
  locale: "en_GB",
  type: "website",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/submit-project", label: "Submit Project" },
] as const;
