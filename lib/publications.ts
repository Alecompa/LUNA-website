import { legacy, plainTitle } from "./site";
import { texToHtml } from "./tex";
import { abstractNotationHtml } from "./format";
import inspire from "@/content/inspire.json";
import verifiedData from "@/content/publications-verified.json";
import publishedAbstracts from "@/content/publication-abstracts.json";
import { bibtexFor, publishedBibtexFor, type PublishedReference } from "./bibtex";
import {
  FIGURES,
  PUBLICATION_EXTRA,
  type Figure,
  type StageId,
} from "./content";

export type Publication = {
  slug: string;
  year: string;
  titleHtml: string;
  title: string;
  journalHtml: string;
  journal: string;
  href?: string;
  authorsHtml: string;
  authors: string;
  /** Explicit group-author credit in the published reference. */
  lunaCollaboration: boolean;
  stage: StageId;
  figure?: Figure;
  summary?: string;
  experiment?: string;
  highlight: boolean;
  story?: "deuterium-nature";
  kind: "article" | "review" | "instrument";
  /** Existing INSPIRE abstract or a verbatim, licensed publisher abstract. */
  abstract?: { html: string; source: string; url?: string; license?: string; licenseUrl?: string; copyright?: string };
  /** INSPIRE's BibTeX, or one built from the archive record. */
  bibtex: string;
  inspire?: number;
  /** Exact publication date when the record gives one (YYYY-MM-DD). */
  date?: string;
  doi?: string;
  arxiv?: string;
  citationVerified?: boolean;
};

const VERIFIED = verifiedData as Record<string, PublishedReference>;
const htmlText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Splits APS-style structured abstracts (Background: … Purpose: …) into labelled paragraphs. */
const structured = (html: string) => {
  const parts = html.split(/\s*\b(Background|Purpose|Methods?|Results|Conclusions?|Summary):\s+/);
  if (parts.length < 5) return `<p>${html}</p>`;
  const out = parts[0].trim() ? [`<p>${parts[0].trim()}</p>`] : [];
  for (let i = 1; i < parts.length; i += 2) out.push(`<p><b>${parts[i]}.</b> ${parts[i + 1].trim()}</p>`);
  return out.join("");
};

type Inspire = { abstract?: string; source?: string; doi?: string; arxiv?: string; inspire?: number; bibtex?: string };
const INSPIRE = inspire as Record<string, Inspire>;
type PublishedAbstract = { abstract: string; source: string; url: string; license?: string; licenseUrl?: string; copyright?: string; format: string };
const PUBLISHED_ABSTRACTS = publishedAbstracts as Record<string, PublishedAbstract>;
// Convert publisher markup for display only; preserve wording and punctuation.
const publishedAbstractHtml = (record: PublishedAbstract) => {
  const markup = record.format === "jats"
    ? record.abstract.replace(/(<\/?)[\w]+:/g, "$1").replace(/<math\b[\s\S]*?<\/math>/g, m => m.replace(/>\s+</g, "><"))
    : record.format === "html-blocks" ? record.abstract : `<p>${record.abstract}</p>`;
  return texToHtml(markup).replace(/\s+/g, " ")
    .replace(/\s+([.,;:])/g, "$1").replace(/:\s+(?=<sup>)/g, ":")
    .replace(/<p>\s+/g, "<p>").replace(/\s+<\/p>/g, "</p>").trim();
};
/** Same key as scripts/fetch-inspire.mjs. */
const abstractKey = (titleHtml: string) => plainTitle(titleHtml).toLowerCase().replace(/[^a-z0-9]/g, "");

const TOPICS: [StageId, RegExp][] = [
  ["c", /12C\s*\+\s*12C|carbon burning/i],
  ["he", /\(α,n\)|\(a,n\)|\(α,γ\)26Mg|\(α,g\)26Mg|helium burning|neutron source|s-process|22Ne\(α/i],
  ["nena", /2[0-6](Ne|Na|Mg|Al)|Mg-Al|NeNa|magnesium|Neon and Sodium|27Al/i],
  ["bbn", /Big Bang|baryon density|primordial|D\(p,γ\)|D\(p,g\)|d\(p,g\)|2H\(α|6Li/i],
  ["cno", /1[2-9][CNOF]\(p|CNO|oxygen|carbon isotopes|15N|meteoritic/i],
  ["pp", /3He|d\(3He|D\(3He|d\(d|solar|Sun|electron screening|screening/i],
];
const INSTRUMENT =
  /setup|detector|accelerator|target|array|Monte Carlo|shielding|background|commissioning|beam heating|straggling|characteri|veto|energy loss|stopping power/i;
const REVIEW =
  /Topical issue|why and how|Status and|Perspectives|Prospects|Nuclear Reaction in Stars|nuclear physics of the hydrogen|Primordial nucleosynthesis$|Shell and explosive|Helium burning and neutron|Nuclear aspects|Past and Future/i;

// Display-only abbreviations; the full journal string stays on the detail page.
const ABBREV: [RegExp, string][] = [
  [/Nuclear Instruments and Methods in Physics Research Section A(: Accelerators, Spectrometers, Detectors and Associated Equipment)?,?/, "Nucl. Instrum. Methods A"],
  [/Monthly Notices of the Royal Astronomical Society/, "MNRAS"],
  [/Journal (of )?Physics G: Nuclear and Particle Physics/, "J. Phys. G"],
  [/Physical Review Letters/, "Phys. Rev. Lett."],
  [/Physical Review C/, "Phys. Rev. C"],
  [/European Physical Journal A/, "Eur. Phys. J. A"],
  [/\s*·\s*Published.*$/, ""],
];
export const shortJournal = (j: string) =>
  ABBREV.reduce((s, [re, r]) => s.replace(re, r), j).trim();

const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, " ")
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .slice(0, 9)
    .join("-")
    .replace(/-+/g, "-");

function build(): Publication[] {
  const seen = new Set<string>();
  return legacy.pages.publications.records.map((p) => {
    const archiveTitle = plainTitle(p.titleHtml);
    let slug = `${p.year}-${slugify(plainTitle(p.slugSource))}`;
    while (seen.has(slug)) slug += "-2";
    seen.add(slug);
    const verified = VERIFIED[slug];
    const cachedAbstract = INSPIRE[abstractKey(p.slugSource)];
    // An erratum must never inherit the original article's abstract or identifiers.
    const abs = verified && cachedAbstract?.doi && verified.doi.toLowerCase() !== cachedAbstract.doi.toLowerCase()
      ? undefined : cachedAbstract;
    const publisherAbstract = !abs?.abstract && verified ? PUBLISHED_ABSTRACTS[verified.doi.toLowerCase()] : undefined;
    const titleHtml = verified?.titleHtml ?? p.titleHtml.replace(/<\/?p>/g, "");
    const title = plainTitle(titleHtml);
    const extras = PUBLICATION_EXTRA.filter((x) => x.match.test(archiveTitle));
    const extra = Object.assign({}, ...extras) as Partial<
      (typeof PUBLICATION_EXTRA)[number]
    >;
    const citation = verified ? `${verified.journalAbbreviation} ${verified.volume}, ${verified.pages.replace(/-/g, "–")} (${verified.year})` : undefined;
    const dateLabel = verified?.date ? new Date(`${verified.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : undefined;
    const journalHtml = verified ? `<p><a href="https://doi.org/${htmlText(verified.doi)}">${htmlText(citation!)}</a>${dateLabel ? ` · Published ${dateLabel}` : ""}</p>` : (p.parts[0] || "");
    const authorsHtml = verified ? `<p>${verified.authors.map(a => htmlText(`${a.given} ${a.family}`)).join(", ")}</p>` : p.parts.slice(1).join("");
    const href = journalHtml.match(/href="([^"]+)"/)?.[1]?.replace(/&amp;/g, "&");
    const stage =
      TOPICS.find(([, re]) => re.test(archiveTitle))?.[0] ??
      (INSTRUMENT.test(archiveTitle) ? "methods" : "pp");
    const kind = REVIEW.test(archiveTitle)
      ? "review"
      : INSTRUMENT.test(archiveTitle)
        ? "instrument"
        : "article";
    return {
      slug,
      year: verified?.year ?? p.year,
      titleHtml,
      title,
      journalHtml,
      journal: plainTitle(journalHtml),
      href,
      authorsHtml,
      authors: plainTitle(authorsHtml),
      lunaCollaboration: /^(?:the\s+)?luna(?:\s+collaboration)?$/i.test(verified?.collaboration?.trim() ?? ""),
      stage: kind === "instrument" && !extra.experiment ? "methods" : stage,
      figure: extra.figure ? FIGURES[extra.figure] : undefined,
      summary: extra.summary,
      experiment: extra.experiment,
      highlight: !!extra.highlight,
      story: extra.story,
      kind,
      abstract: abs?.abstract ? { html: abstractNotationHtml(structured(texToHtml(abs.abstract))), source: abs.source ?? "" } : publisherAbstract ? {
        html: abstractNotationHtml(publishedAbstractHtml(publisherAbstract)), source: publisherAbstract.source,
        url: publisherAbstract.url, license: publisherAbstract.license,
        licenseUrl: publisherAbstract.licenseUrl, copyright: publisherAbstract.copyright,
      } : undefined,
      bibtex: abs?.bibtex ?? "",
      inspire: abs?.inspire,
      date: verified?.date ?? dateOf(plainTitle(journalHtml)),
      doi: verified?.doi ?? abs?.doi ?? href?.match(/10\.\d{4,9}\/[^\s"?#]+/)?.[0],
      arxiv: abs?.arxiv,
      citationVerified: !!verified,
    };
  });
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dateOf = (journal: string) => {
  const m = journal.match(/Published (\d{1,2}) ([A-Z][a-z]+) (\d{4})/);
  const month = m ? MONTHS.indexOf(m[2]) + 1 : 0;
  return m && month ? `${m[3]}-${String(month).padStart(2, "0")}-${m[1].padStart(2, "0")}` : undefined;
};

/** Author names split out of the archive string, without the collaboration tag. */
export const authorList = (authors: string) =>
  authors
    .replace(/\s*\(LUNA Collaboration\)\s*/, "")
    .split(/,\s*|\s+and\s+/)
    .map((a) => a.trim())
    .filter(Boolean);

function withBibtex(list: Publication[]) {
  const used = new Set<string>();
  for (const p of list) {
    const verified = VERIFIED[p.slug];
    if (verified) {
      let key = p.bibtex.match(/^@\w+\{([^,]+),/)?.[1] ?? `LUNA:${p.slug.replace(/-/g, "")}`;
      while (used.has(key)) key += "x";
      used.add(key);
      p.bibtex = publishedBibtexFor(verified, key, p.arxiv);
      continue;
    }
    if (p.bibtex) continue;
    p.bibtex = bibtexFor(
      {
        title: p.title,
        authors: authorList(p.authors),
        collaboration: p.lunaCollaboration,
        journal: p.journal,
        year: p.year,
        doi: p.doi,
        href: p.href,
      },
      used,
    );
  }
  return list;
}

export const publications = withBibtex(build()).sort((a,b) => Number(b.year) - Number(a.year));
export const highlights = publications.filter((p) => p.highlight);
export const publicationsFor = (experimentId: string) =>
  publications.filter((p) => p.experiment === experimentId);
export const publicationBySlug = (slug: string) =>
  publications.find((p) => p.slug === slug);

/** Shortened author list: first authors, then "et al." */
export const shortAuthors = (authors: string, n = 3) => {
  const list = authors
    .replace(/\(LUNA Collaboration\)/, "")
    .split(/,\s*|\s+and\s+/)
    .map((a) => a.trim())
    .filter(Boolean);
  return list.length > n ? `${list.slice(0, n).join(", ")} et al.` : list.join(", ");
};
