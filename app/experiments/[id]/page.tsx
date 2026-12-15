import { Sup } from "@/app/components/sup";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiments, experimentById, asset, rateFor } from "@/lib/site";
import { FIGURES, stageById } from "@/lib/content";
import { publicationsFor } from "@/lib/publications";
import { PageHead, Fig, Rx, Status } from "@/app/components/ui";
import LegacyContent from "@/app/components/legacy-content";

export const dynamicParams = false;
export function generateStaticParams() {
  return experiments.map((e) => ({ id: e.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const e = experimentById((await params).id);
  return { title: e ? e.name : "Experiment" };
}

// The archive bodies repeat the reaction and PI as headings; drop them.
const body = (html: string) =>
  html.replace(/^\s*<div>\s*<h4>[\s\S]*?<\/h4>\s*/, "<div>").replace(/<h5>\s*PI:[\s\S]*?<\/h5>/i, "").replace(/<h5>\s*<\/h5>/g, "");

// Some archive bodies end with their own publication list; the page renders a linked one.
const withoutPublications = (html: string) =>
  html.replace(/<(h4|p)>\s*(?:<strong>)?Publications:?(?:<\/strong>)?\s*<\/\1>[\s\S]*$/, "</div>");

export default async function ExperimentPage({ params }: { params: Promise<{ id: string }> }) {
  const e = experimentById((await params).id);
  if (!e) notFound();
  const stage = stageById(e.stage);
  const pubs = publicationsFor(e.id);
  const figs = (e.figures ?? []).map((f) => FIGURES[f]);
  const siblings = experiments.filter((x) => x.name === e.name && x.id !== e.id);
  const rate = rateFor(e.name);
  return (
    <>
      <PageHead crumbs={[["Experiments", "/experiments/"], [e.name]]} title={<Rx html={e.title} />}>
        <p className="meta" data-pagefind-ignore>
          <Status status={e.status} />
          <span>{stage.name}</span>
          <span>{e.facility}</span>
        </p>
      </PageHead>
      <div className="shell detail page-end">
        <article>
          {e.result && (
            <div className="result">
              <h2>Key result</h2>
              <p><Sup text={e.result} /></p>
            </div>
          )}
          {e.image && <img className="detail-photo" src={asset(e.image)} alt={`Setup for ${e.name}`} />}
          {figs.length > 0 && (
            <div className={figs.length > 1 ? "detail-figs two" : "detail-figs"}>
              {figs.map((f) => <Fig key={f.src} figure={f} />)}
            </div>
          )}
          <LegacyContent html={pubs.length ? withoutPublications(body(e.html)) : body(e.html)} />
          {pubs.length > 0 && (
            <>
              <h2 className="block-title">Publications</h2>
              <div className="related">
                {pubs.map((p) => (
                  <Link key={p.slug} href={`/publications/${p.slug}/`}>
                    <Rx as="strong" html={p.titleHtml} />
                    <span>{p.journal}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </article>
        <aside>
          <dl className="facts">
            <div><dt>Status</dt><dd>{e.status === "ongoing" ? "Ongoing" : "Completed"}</dd></div>
            <div><dt>Facility</dt><dd>{e.facility}</dd></div>
            <div><dt>Burning stage</dt><dd>{stage.name}</dd></div>
            {stage.temperature && <div><dt>Temperature</dt><dd><Sup text={stage.temperature} /></dd></div>}
            {e.energies && <div><dt>Energies</dt><dd><Sup text={e.energies} /></dd></div>}
            {e.technique && <div><dt>Technique</dt><dd><Sup text={e.technique} /></dd></div>}
            {e.pi && <div><dt>{e.pi.match(/,| and |\//) ? "Principal investigators" : "Principal investigator"}</dt><dd>{e.pi}</dd></div>}
          </dl>
          {rate && (
            <Link className="btn btn-primary" href={`/reaction-rates/?rate=${rate.id}`}>Reaction rate table</Link>
          )}
          <div className="aside-links">
            {siblings.map((s) => (
              <Link key={s.id} href={`/experiments/${s.id}/`} className="text-link">
                Same reaction at {s.facility}
              </Link>
            ))}
            <Link href="/experiments/" className="back-link">All experiments</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
