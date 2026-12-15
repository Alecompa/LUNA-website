import { Sup } from "@/app/components/sup";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { legacy, experimentById, rateFor, asset } from "@/lib/site";
import { authorList, publications, publicationBySlug, publicationsFor } from "@/lib/publications";
import CopyButton from "@/app/components/copy-button";
import { stageById } from "@/lib/content";
import { Fig, Rx, Status } from "@/app/components/ui";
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
  const authors = authorList(p.authors);
  const SHOWN = 12;
  const sourceNote = p.abstract
    ? /arxiv/i.test(p.abstract.source)
      ? `Authors’ abstract${p.arxiv ? ` (arXiv:${p.arxiv})` : ""}, via INSPIRE-HEP.`
      : `Abstract${p.abstract.source ? ` as published (${p.abstract.source})` : ""}, via INSPIRE-HEP.`
    : "";
  return (
    <div className="shell paper page-end">
      <header className="paper-head">
        <nav className="crumbs" aria-label="Breadcrumb" data-pagefind-ignore>
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/publications/">Publications</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{p.year}</span>
        </nav>
        <p className="paper-journal">
          {p.journal}
          {p.highlight && <span className="status ongoing">Highlight</span>}
        </p>
        <Rx as="h1" className="h1" html={p.titleHtml} />
        <div className="paper-authors">
          {authors.slice(0, SHOWN).join(", ")}
          {authors.length > SHOWN && " "}
          {authors.length > SHOWN && (
            <details>
              <summary>and {authors.length - SHOWN} more</summary>
              {authors.slice(SHOWN).join(", ")}
            </details>
          )}
          {/\(LUNA Collaboration\)/.test(p.authors) && <span className="collab-name"> (LUNA Collaboration)</span>}
        </div>
        <div className="actions">
          {p.href && (
            <a className="btn btn-primary" href={p.href}>
              Read the paper <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          {p.arxiv && (
            <a className="btn btn-secondary" href={`https://arxiv.org/abs/${p.arxiv}`}>
              arXiv preprint <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          <a className="btn btn-secondary" href="#cite">Cite</a>
          <Link className="btn btn-secondary" href="/contact/#papers">Request a copy</Link>
        </div>
      </header>

      <div className="detail">
        <article>
          {p.abstract && (
            <section className="abstract" aria-labelledby="h-abstract">
              <h2 id="h-abstract">Abstract</h2>
              <div dangerouslySetInnerHTML={{ __html: p.abstract.html }} />
              <p className="abstract-source">{sourceNote}</p>
            </section>
          )}
          {p.summary && (
            <div className="result">
              <h2>LUNA in short</h2>
              <p><Sup text={p.summary} /></p>
            </div>
          )}
          {p.figure && !story && <div className="detail-figs"><Fig figure={p.figure} /></div>}
          {story && <LegacyContent html={story} />}
          <section className="paper-cite" id="cite" aria-labelledby="h-cite">
            <div className="paper-cite-head">
              <h2 id="h-cite">Cite</h2>
              <CopyButton text={p.bibtex} label="Copy BibTeX" />
            </div>
            <pre>{p.bibtex}</pre>
            <p className="abstract-source">
              {p.inspire ? (
                <>BibTeX from <a href={`https://inspirehep.net/literature/${p.inspire}`}>INSPIRE-HEP</a>.</>
              ) : (
                "BibTeX from the LUNA archive record; check volume and pages against the journal."
              )}{" "}
              <a href={asset("/publications/luna-publications.bib")} download>All LUNA papers (.bib)</a>
            </p>
          </section>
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
          <dl className="facts">
            <div><dt>Journal</dt><dd>{p.journal.replace(/\s*·\s*Published.*$/, "")}</dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            <div><dt>Topic</dt><dd>{stage.name}</dd></div>
            {p.inspire && <div><dt>INSPIRE</dt><dd><a className="text-link" href={`https://inspirehep.net/literature/${p.inspire}`}>Record {p.inspire}</a></dd></div>}
            {p.doi && <div><dt>DOI</dt><dd><a className="text-link" href={`https://doi.org/${p.doi}`}>{p.doi}</a></dd></div>}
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
            <Link href="/publications/" className="back-link">All publications</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
