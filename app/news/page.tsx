import Link from "next/link";
import { PageHead } from "../components/ui";
import { allNews } from "@/lib/news";
import { formatDate } from "@/lib/format";
export const metadata = { title: "News" };
export default async function News() {
  const news = await allNews();
  return (
    <>
      <PageHead crumbs={[["News"]]} title="News" lead="Announcements and stories from the LUNA collaboration." />
      <div className="shell page-end">
        <ul className="news-cards">
          {news.map((n) => (
            <li key={n.id}>
              <Link href={`/news/${n.id}/`}>
                <time dateTime={n.date}>{formatDate(n.date)}</time>
                <h2 className="h3" dangerouslySetInnerHTML={{ __html: n.title }} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
