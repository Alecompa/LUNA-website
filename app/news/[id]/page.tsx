import { notFound } from "next/navigation";
import Link from "next/link";
import { allNews } from "@/lib/news";
import { formatDate } from "@/lib/format";
import { asset, plainTitle } from "@/lib/site";
import LegacyContent from "@/app/components/legacy-content";
export const dynamicParams = false;
export async function generateStaticParams() {
  return (await allNews()).map((n) => ({ id: n.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = (await allNews()).find((n) => n.id === id);
  return { title: n ? plainTitle(n.title) : "News" };
}
export default async function NewsArticle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = (await allNews()).find((n) => n.id === id);
  if (!n) notFound();
  // Show the cover only when the story does not already include it.
  const cover = n.image && !n.logo && !n.html?.includes(n.image) ? n.image : undefined;
  return (
    <article className="reading page-end">
      <header className="reading-head">
        <nav className="crumbs" aria-label="Breadcrumb" data-pagefind-ignore>
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/news/">News</Link>
        </nav>
        <time dateTime={n.date}>{formatDate(n.date)}</time>
        <h1 className="h1" dangerouslySetInnerHTML={{ __html: n.title }} />
      </header>
      {cover && <img className="reading-cover" src={asset(cover)} alt="" />}
      <LegacyContent html={n.html ?? ""} />
      <p className="reading-end">
        <Link className="back-link" href="/news/">All news</Link>
      </p>
    </article>
  );
}
