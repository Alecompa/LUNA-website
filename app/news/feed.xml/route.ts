import { allNews } from "@/lib/news";
import { plainTitle } from "@/lib/paths";
import { rss } from "@/lib/rss";

export const dynamic = "force-static";

export async function GET() {
  const news = await allNews();
  return rss({
    title: "LUNA news",
    path: "/news/feed.xml",
    description: "Announcements and stories from the LUNA collaboration.",
    items: news.slice(0, 30).map((n) => ({
      title: plainTitle(n.title),
      link: `/news/${n.id}/`,
      guid: `luna-news-${n.id}`,
      date: n.date,
      description: n.excerpt,
    })),
  });
}
