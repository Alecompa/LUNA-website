import { siteUrl } from "./paths";

export type FeedItem = { title: string; link: string; description: string; date?: string; guid: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** An RSS 2.0 document; links are site paths, made absolute here. */
export function rss(feed: { title: string; path: string; description: string; items: FeedItem[] }) {
  const abs = (path: string) => `${siteUrl}${path}`;
  const dates = feed.items.map((i) => i.date).filter(Boolean).sort() as string[];
  const latest = dates.at(-1);
  const items = feed.items
    .map(
      (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(abs(i.link))}</link>
      <guid isPermaLink="false">${esc(i.guid)}</guid>${i.date ? `\n      <pubDate>${new Date(i.date).toUTCString()}</pubDate>` : ""}
      <description>${esc(i.description)}</description>
    </item>`,
    )
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(feed.title)}</title>
    <link>${esc(abs("/"))}</link>
    <atom:link href="${esc(abs(feed.path))}" rel="self" type="application/rss+xml" />
    <description>${esc(feed.description)}</description>
    <language>en</language>${latest ? `\n    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
