import Link from "next/link";
import { PageHead } from "../components/ui";
import { allNews } from "@/lib/news";
import { asset } from "@/lib/site";
import { formatDate } from "@/lib/format";
export const metadata = { title: "News" };
export default async function News() {
  const news = await allNews();
  return (
    <>
      <PageHead crumbs={[["News"]]} title="News" lead="Announcements and stories from the LUNA collaboration.">
        <p className="meta"><a href={asset("/news/feed.xml")}>RSS feed</a></p>
      </PageHead>
      <div className="shell page-end">
        <ol className="news-list">
          {news.map((n) => (
            <li key={n.id}>
              <Link href={`/news/${n.id}/`}>
                <span className={n.logo ? "news-thumb logo" : "news-thumb"}>
                  {n.image && <img src={asset(n.image)} alt="" loading="lazy" />}
                </span>
                <span className="news-text">
                  <time dateTime={n.date}>{formatDate(n.date)}</time>
                  <h2 dangerouslySetInnerHTML={{ __html: n.title }} />
                  <p dangerouslySetInnerHTML={{ __html: n.excerpt }} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
