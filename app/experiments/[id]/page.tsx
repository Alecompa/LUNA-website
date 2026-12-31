import { Sup } from "@/app/components/sup";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiments, experimentById, asset, rateFor } from "@/lib/site";
import { FIGURES, stageById } from "@/lib/content";
import { publicationsFor } from "@/lib/publications";
import { abstractNotationHtml } from "@/lib/format";
import { PageHead, Fig, Rx, Status } from "@/app/components/ui";
import LegacyContent from "@/app/components/legacy-content";
import Zoomable from "@/app/components/zoomable";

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

// Move the archive's standalone image paragraphs and captioned figures into the
// same gallery as the curated photos, leaving the surrounding prose intact.
function separateImages(html: string) {
  const photos: { src: string; alt: string; caption?: string; width?: number; height?: number }[] = [];
  const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
  const text = html.replace(
    /<figure\b[^>]*>\s*(<img\b[^>]*>)\s*(?:<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>)?\s*<\/figure>|<p\b[^>]*>(?:\s|&nbsp;)*?(<img\b[^>]*>)(?:\s|&nbsp;)*?<\/p>/gi,
    (original, figureImage, caption, paragraphImage) => {
      const tag = figureImage || paragraphImage;
      const src = attribute(tag, "src");
      if (!src) return original;
      photos.push({ src, alt: attribute(tag, "alt") || "Experimental setup", caption, width: Number(attribute(tag, "width")) || undefined, height: Number(attribute(tag, "height")) || undefined });
      return "";
    },
  ).replace(/<div class="setup-photos">\s*<\/div>/g, "");
  return { text, photos };
}

export default async function ExperimentPage({ params }: { params: Promise<{ id: string }> }) {
  const e = experimentById((await params).id);
  if (!e) notFound();
  const stage = stageById(e.stage);
  const pubs = publicationsFor(e.id);
  const figs = (e.figures ?? []).map((f) => FIGURES[f]);
  const { text, photos } = separateImages(pubs.length ? withoutPublications(body(e.html)) : body(e.html));
  const curatedSources = new Set(figs.map((f) => f.src));
  const cover = e.image && !curatedSources.has(e.image) && !photos.some((p) => p.src === e.image) ? e.image : undefined;
  const archivePhotos = photos.filter((p, index) => !curatedSources.has(p.src) && photos.findIndex((other) => other.src === p.src) === index);
  const galleryCount = Number(Boolean(cover)) + figs.length + archivePhotos.length;
  const compactDescription = e.id === "10b-alpha" || e.id === "27al-pg" || e.id === "22ne-ag" || e.id === "12c-12c";
  const descriptionText = e.id === "12c-12c"
    ? text.replace(/<p>\s*<strong><sup>12<\/sup>C\+<sup>12<\/sup>C<\/strong>\s*<\/p>/i, "").replace(/<p>\s*<b>(?:Astrophysical Motivation|Experiment)<\/b>\s*<\/p>/gi, "").replace(/<br\s*\/?>\s*/gi, " ")
    : text;
  const description = compactDescription
    ? abstractNotationHtml(descriptionText.replace(/<h[1-6]>(?:\s|&nbsp;)*<\/h[1-6]>/g, "").replace(/<h[1-6]>\s*(?:Experimental setup|Astrophysical Motivation|Experimental Aims)\s*<\/h[1-6]>/gi, "").replace(/<\/p>\s*<p>/g, " "))
    : text;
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
          <LegacyContent html={description} className={compactDescription ? "experiment-description-compact" : ""} />
          {galleryCount > 0 && (
            <div className={`experiment-gallery${galleryCount > 1 ? " two" : ""}${e.id === "12c-12c" ? " carbon-fusion" : ""}`} aria-label="Experiment images">
              {cover && (
                <figure className="fig">
                  <Zoomable src={asset(cover)} alt={`Setup for ${e.name}`} className="fig-frame photo" />
                </figure>
              )}
              {figs.map((f) => <Fig key={f.src} figure={f} showCaption={false} />)}
              {archivePhotos.map((p) => (
                <figure className="fig" key={p.src}>
                  <Zoomable src={asset(p.src)} alt={p.alt} width={p.width} height={p.height} className="fig-frame photo" />
                </figure>
              ))}
            </div>
          )}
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
