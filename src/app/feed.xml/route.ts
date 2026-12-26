import { getProjects } from "@/lib/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const projects = getProjects()
    .slice(0, 20)
    .map((project) => {
      const repoUrl = project.repoUrl;
      return `<item>
        <title>${escapeXml(project.name)}</title>
        <link>${escapeXml(repoUrl)}</link>
        <guid>${escapeXml(repoUrl)}</guid>
        <description>${escapeXml(project.description)}</description>
        <pubDate>${new Date(project.addedOn).toUTCString()}</pubDate>
    </item>`;
    });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <description>${escapeXml(siteDescription)}</description>
    <link>${escapeXml(siteUrl)}</link>
    ${projects.join("\n")}
  </channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
      },
    },
  );
}
