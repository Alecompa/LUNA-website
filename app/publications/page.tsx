import Link from "next/link";
import { PageHead, Rx } from "../components/ui";
import PublicationBrowser from "../components/publication-browser";
import { archiveUpdated, asset } from "@/lib/site";
import { publications, highlights, shortJournal } from "@/lib/publications";
import { REVIEWS, stageById } from "@/lib/content";
export const metadata = { title: "Publications" };
export default function Publications() {
  const featured = highlights.filter((p) => p.figure).slice(0, 4);
  const firstYear = publications.at(-1)?.year;
  return (
    <>
      <PageHead
        crumbs={[["Publications"]]}
        title="Publications"
        lead={`${publications.length} publications since ${firstYear}: journal papers, proceedings and errata. Updated ${archiveUpdated}.`}
      >
        <p className="meta">
          <Link href="/theses/">Theses</Link>
          <a href={REVIEWS.oxford.href}>Review: Oxford Research Encyclopedia (2026)</a>
          <a href={REVIEWS.annrev.href}>Review: Annu. Rev. Nucl. Part. Sci. (2022)</a>
          <a href={asset("/publications/luna-publications.bib")} download>All papers as BibTeX</a>
          <a href={asset("/publications/feed.xml")}>RSS feed</a>
        </p>
      </PageHead>
      <div className="shell page-end">
        <section aria-labelledby="h-highlights">
          <div className="section-head"><h2 className="h2" id="h-highlights">Highlights</h2></div>
          <div className="highlight-grid">
            {featured.map((p) => (
              <Link key={p.slug} href={`/publications/${p.slug}/`} className="highlight-card">
                <div className="thumb"><img src={asset(p.figure!.src)} alt="" loading="lazy" /></div>
                <div>
                  <span className="tag">{stageById(p.stage).name} · {p.year}</span>
                  <Rx as="h3" html={p.titleHtml} />
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="section" aria-labelledby="h-all">
          <div className="section-head"><h2 className="h2" id="h-all">All publications</h2></div>
          <PublicationBrowser items={publications.map((p) => ({ slug: p.slug, year: p.year, titleHtml: p.titleHtml, title: p.title, journal: p.journal, authors: p.authors, stage: p.stage, highlight: p.highlight, short: shortJournal(p.journal), thumb: p.figure?.src }))} />
        </section>
      </div>
    </>
  );
}
