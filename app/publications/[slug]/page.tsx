import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { legacy, experimentById, rateFor } from "@/lib/site";
import { publications, publicationBySlug, publicationsFor } from "@/lib/publications";
import { stageById } from "@/lib/content";
import { PageHead, Fig, Rx, Status } from "@/app/components/ui";
import LegacyContent from "@/app/components/legacy-content";

export const dynamicParams = false;
export function generateStaticParams() {
  return publications.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = publicationBySlug((await params).slug);
  return { title: p?.title ?? "Publication", description: p?.summary };
}

export default async function PublicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = publicationBySlug((await params).slug);
  if (!p) notFound();
  const exp = p.experiment ? experimentById(p.experiment) : undefined;
  const stage = stageById(p.stage);
  const siblings = p.experiment ? publicationsFor(p.experiment).filter((x) => x.slug !== p.slug) : [];
  const rate = exp ? rateFor(exp.name) : undefined;
  // The Nature deuterium story was a stand-alone page on the old site.
  const story = p.story ? legacy.pages[p.story].html.replace(/<h3>[\s\S]*?<\/h3>/, "").replace(/<p>A paper entitled[\s\S]*?<\/p>/, "") : "";
  const authorCount = p.authors.split(/,\s*/).filter(Boolean).length;
  return (
    <>
      <PageHead crumbs={[["Publications", "/publications/"], [p.year]]} title={<Rx html={p.titleHtml} />}>
        <p className="meta">
          <span>{p.journal}</span>
          <span>{stage.name}</span>
          {p.highlight && <span className="status ongoing">Highlight</span>}
        </p>
      </PageHead>
      <div className="shell detail page-end">
        <article>
          {p.summary && (
            <div className="result">
              <h2>In short</h2>
              <p>{p.summary}</p>
            </div>
          )}
          {p.figure && !story && <div className="detail-figs"><Fig figure={p.figure} /></div>}
          {story && <LegacyContent html={story} />}
          <h2 className="block-title">Authors ({authorCount})</h2>
          <p className="authors">{p.authors}</p>
          {siblings.length > 0 && (
            <>
              <h2 className="block-title">Same experiment</h2>
              <div className="related">
                {siblings.map((s) => (
                  <Link key={s.slug} href={`/publications/${s.slug}/`}>
                    <Rx as="strong" html={s.titleHtml} />
                    <span>{s.journal}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </article>
        <aside>
          {p.href && (
            <a className="btn btn-primary" href={p.href}>
              Read the paper <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          <dl className="facts">
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            <div><dt>Journal</dt><dd>{p.journal}</dd></div>
            <div><dt>Topic</dt><dd>{stage.name}</dd></div>
          </dl>
          {exp && (
            <Link href={`/experiments/${exp.id}/`} className="aside-card">
              <span className="tag">Experiment</span>
              <Rx as="strong" html={exp.title} />
              <span className="tag"><Status status={exp.status} /> · {exp.facility}</span>
            </Link>
          )}
          <div className="aside-links">
            {rate && <Link className="text-link" href={`/reaction-rates/?rate=${rate.id}`}>Reaction rate table</Link>}
            <Link href="/contact/#papers" className="text-link">Request a copy</Link>
            <Link href="/publications/" className="back-link">All publications</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
