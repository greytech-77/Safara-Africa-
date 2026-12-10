import { posts } from "@/content/journal";
import { site } from "@/content/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

const x = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);

export function GET() {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${x(p.fullTitle)}</title>
      <link>${abs(`/journal/${p.slug}`)}</link>
      <guid isPermaLink="true">${abs(`/journal/${p.slug}`)}</guid>
      <description>${x(p.excerpt)}</description>
      <category>${x(p.category)}</category>
      <pubDate>${new Date(p.publishedAt + "T08:00:00Z").toUTCString()}</pubDate>
      <enclosure url="${abs(p.heroImage.src)}" type="image/jpeg" length="0" />
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Safara Journal</title>
    <link>${abs("/journal")}</link>
    <atom:link href="${abs("/journal/rss.xml")}" rel="self" type="application/rss+xml" />
    <description>Tanzania safari, Kilimanjaro and Zanzibar guides from ${x(site.name)}.</description>
    <language>en</language>
    <lastBuildDate>${new Date(Math.max(...posts.map((p) => +new Date(p.updatedAt)))).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
