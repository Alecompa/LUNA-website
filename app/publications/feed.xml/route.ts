import { publications, shortAuthors } from "@/lib/publications";
import { rss } from "@/lib/rss";

export const dynamic = "force-static";

/** The latest papers. Only records with a known date carry a pubDate. */
export async function GET() {
  return rss({
    title: "LUNA publications",
    path: "/publications/feed.xml",
    description: "New papers from the LUNA collaboration.",
    items: publications.slice(0, 30).map((p) => ({
      title: p.title,
      link: `/publications/${p.slug}/`,
      guid: p.doi ? `doi:${p.doi}` : `luna-paper-${p.slug}`,
      date: p.date,
      description: [
        `${p.journal.replace(/\s*·\s*Published.*$/, "")}. ${shortAuthors(p.authors)}.`,
        p.abstract ? p.abstract.html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "",
      ].filter(Boolean).join(" "),
    })),
  });
}
