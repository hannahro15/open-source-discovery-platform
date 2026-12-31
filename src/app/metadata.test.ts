import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Metadata } from "next";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import {
  getProjectPath,
  getProjects,
  getProjectSearchDescription,
} from "@/lib/projects";
import {
  openGraphWithoutImage,
  sharedOpenGraph,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";

// Every page.tsx under src/app is checked, so a new page is covered without
// adding it to a list here. Failures name the page and what's missing.

const appDir = path.join(process.cwd(), "src", "app");

interface PageModule {
  metadata?: Metadata;
  generateMetadata?: (props: {
    params: Promise<Record<string, string>>;
    searchParams: Promise<Record<string, string>>;
  }) => Promise<Metadata> | Metadata;
}

interface ResolvedPage {
  path: string;
  file: string;
  metadata: Metadata;
  hasPreviewImageFile: boolean;
  isProjectPage: boolean;
}

function routeFor(file: string): string {
  const segments = path
    .dirname(file)
    .split(path.sep)
    .filter(
      (segment) =>
        segment !== "." &&
        // Route groups organise files without appearing in the address.
        !/^\(.*\)$/.test(segment),
    );
  return `/${segments.join("/")}`.replace(/\/$/, "") || "/";
}

function hasPreviewImageFile(file: string): boolean {
  const dir = path.join(appDir, path.dirname(file));
  return ["tsx", "ts", "js", "png", "jpg", "jpeg", "gif"].some((extension) =>
    existsSync(path.join(dir, `opengraph-image.${extension}`)),
  );
}

async function loadPages(): Promise<{
  pages: ResolvedPage[];
  staticPaths: string[];
}> {
  const files = (readdirSync(appDir, { recursive: true }) as string[])
    .filter((file) => path.basename(file) === "page.tsx")
    // Private folders and parallel-route slots are not pages of their own.
    .filter(
      (file) =>
        !file
          .split(path.sep)
          .some(
            (segment) => segment.startsWith("_") || segment.startsWith("@"),
          ),
    )
    .sort();

  const pages: ResolvedPage[] = [];
  const staticPaths: string[] = [];

  for (const file of files) {
    const route = routeFor(file);
    const pageModule = (await import(
      pathToFileURL(path.join(appDir, file)).href
    )) as PageModule;
    const previewImageFile = hasPreviewImageFile(file);

    if (route === "/projects/[slug]") {
      // One resolved page per listed project.
      for (const project of getProjects()) {
        const metadata =
          (await pageModule.generateMetadata?.({
            params: Promise.resolve({ slug: project.slug }),
            searchParams: Promise.resolve({}),
          })) ?? {};
        pages.push({
          path: getProjectPath(project),
          file: `${file} (${project.slug})`,
          metadata,
          hasPreviewImageFile: previewImageFile,
          isProjectPage: true,
        });
      }
      continue;
    }

    if (route.includes("[")) {
      throw new Error(
        `${file}: dynamic route ${route} needs sample params in metadata.test.ts before its metadata can be checked`,
      );
    }

    staticPaths.push(route);
    const metadata =
      pageModule.metadata ??
      (await pageModule.generateMetadata?.({
        params: Promise.resolve({}),
        searchParams: Promise.resolve({}),
      })) ??
      {};
    pages.push({
      path: route,
      file,
      metadata,
      hasPreviewImageFile: previewImageFile,
      isProjectPage: false,
    });
  }

  return { pages, staticPaths };
}

const { pages, staticPaths } = await loadPages();

function titleText(title: Metadata["title"]): string | undefined {
  if (typeof title === "string") {
    return title;
  }
  if (title && "absolute" in title) {
    return title.absolute;
  }
  if (title && "default" in title) {
    return title.default;
  }
  return undefined;
}

function previewImages(
  images: NonNullable<Metadata["openGraph"]>["images"],
): { url?: string; alt?: string }[] {
  if (!images) {
    return [];
  }
  return (Array.isArray(images) ? images : [images]).map((image) =>
    typeof image === "object" && "url" in image
      ? { url: String(image.url), alt: image.alt }
      : { url: String(image) },
  );
}

describe("page metadata", () => {
  it("finds the pages under src/app", () => {
    expect(staticPaths).toContain("/");
    expect(staticPaths).toContain("/projects");
    expect(pages.some((page) => page.isProjectPage)).toBe(true);
  });

  it.each(pages)("$path has a title", (page) => {
    expect(
      titleText(page.metadata.title)?.trim(),
      `${page.path} (${page.file}) is missing a title`,
    ).toBeTruthy();
  });

  it.each(pages)(
    "$path has its own description, canonical URL and link preview",
    (page) => {
      const label = `${page.path} (${page.file})`;
      const { metadata } = page;

      expect(
        metadata.description?.trim(),
        `${label} is missing a description`,
      ).toBeTruthy();
      expect(
        metadata.description,
        `${label} uses the site description instead of its own`,
      ).not.toBe(siteDescription);
      expect(
        metadata.alternates?.canonical,
        `${label} canonical URL should be ${page.path}`,
      ).toBe(page.path);
      expect(
        metadata.openGraph?.url,
        `${label} openGraph.url should be ${page.path}`,
      ).toBe(page.path);
      expect(
        metadata.openGraph?.description,
        `${label} openGraph.description should match its description`,
      ).toBe(metadata.description);

      // A page that sets its own openGraph loses the shared fields unless it
      // spreads them in, so check they survived. Project pages set their own
      // preview image instead of the shared one.
      expect(
        metadata.openGraph,
        `${label} is missing the shared link preview fields`,
      ).toMatchObject(
        page.isProjectPage ? openGraphWithoutImage : sharedOpenGraph,
      );

      const images = previewImages(metadata.openGraph?.images);
      expect(
        images.length > 0 || page.hasPreviewImageFile,
        `${label} is missing a link preview image (openGraph.images or an opengraph-image file)`,
      ).toBe(true);
      for (const image of images) {
        expect(
          image.url,
          `${label} link preview image is missing its address`,
        ).toBeTruthy();
        expect(
          image.alt?.trim(),
          `${label} link preview image is missing alt text`,
        ).toBeTruthy();
      }
    },
  );

  it("gives every page its own description", () => {
    const pathsByDescription = new Map<string, string[]>();
    for (const page of pages) {
      const description = page.metadata.description ?? "";
      pathsByDescription.set(description, [
        ...(pathsByDescription.get(description) ?? []),
        page.path,
      ]);
    }
    const shared = [...pathsByDescription.entries()]
      .filter(([, paths]) => paths.length > 1)
      .map(([description, paths]) => `${paths.join(", ")}: "${description}"`);
    expect(shared, "pages share a description").toEqual([]);
  });

  it("lists every page and project once in the sitemap", () => {
    const expected = [
      ...staticPaths,
      ...getProjects().map((project) => getProjectPath(project)),
    ].map((pagePath) => `${siteUrl}${pagePath}`);
    const actual = sitemap().map((entry) => entry.url);
    const missing = expected.filter((url) => !actual.includes(url));
    const extra = actual.filter((url) => !expected.includes(url));
    const duplicates = [
      ...new Set(actual.filter((url, index) => actual.indexOf(url) !== index)),
    ];
    expect(
      { missing, extra, duplicates },
      "sitemap should list every page and project exactly once",
    ).toEqual({ missing: [], extra: [], duplicates: [] });
  });

  it("says a project is looking for contributors in search results", () => {
    const project = getProjects()[0];
    const page = pages.find(
      (candidate) => candidate.path === getProjectPath(project),
    );
    const title = `Contribute to ${project.name}`;
    const description = getProjectSearchDescription(project);
    expect(page?.metadata.title).toEqual({ absolute: title });
    expect(page?.metadata.description).toBe(description);
    expect(description.endsWith(project.description)).toBe(true);
    expect(page?.metadata.openGraph).toMatchObject({
      url: page?.path,
      title,
      description,
      images: {
        url: `${page?.path}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${project.name}, listed on ${siteName}`,
      },
    });
  });
});
