import { legacy, newsTitles } from "./site";
import { getAllContentData } from "@/utils/markdown";
import { plainTitle } from "./paths";

export type NewsItem = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  /** Photo for cards and the article head; logos are shown small, not as photos. */
  image?: string;
  logo?: boolean;
  html?: string;
};

// The first paragraph that is not the archive's own repeated title.
const excerptOf = (html: string, title: string) => {
  const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => plainTitle(m[1]));
  const text = paras.find((p) => p.length > 60 && p !== plainTitle(title)) ?? paras[0] ?? "";
  return text.length > 200 ? `${text.slice(0, 200).replace(/\s+\S*$/, "")}…` : text;
};

/** Archive announcements and collaboration stories in one feed, newest first. */
export async function allNews(): Promise<NewsItem[]> {
  const stories = await getAllContentData();
  return [
    ...legacy.news.map((n) => ({
      id: n.id,
      title: newsTitles[n.id] ?? n.title,
      date: n.date,
      excerpt: excerptOf(n.html, n.title),
      // Items without a picture show the LUNA logo, like the archive's logo images.
      image: n.image || "/logo_v5h.png",
      logo: !n.image || /Logo/.test(n.image),
      // The archive repeats the headline as a bold first paragraph.
      html: n.html.replace(/^\s*<div>\s*<p><b>[\s\S]*?<\/b>\s*<\/p>/, "<div>"),
    })),
    ...stories.map((s) => ({ id: s.id, title: s.title, date: s.date, excerpt: s.excerpt, image: s.coverImage, html: s.content })),
  ]
    .filter((item) => !item.date.startsWith("2024-"))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
