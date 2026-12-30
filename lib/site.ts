import rawData from "@/content/imported/legacy.json";
import updates from "@/content/updates.json";
import experimentUpdates from "@/content/experiments.json";
import { EXPERIMENT_EXTRA, type ExperimentExtra } from "./content";
// Typographic fixes for the archive text, applied at load so the pinned
// import stays byte-identical: ASCII g/a for γ/α in reaction notation,
// mathematical-italic letters the web font lacks, a reversed quote, and a
// placeholder page number on an accepted paper.
const GAP = String.raw`((?:</?(?:b|i|strong|em|span)[^>]*>|\s)*)`;
const NOTATION = new RegExp(String.raw`\(${GAP}([pnaα])${GAP},${GAP}([gnpaγα])${GAP}\)`, "g");
const MATH_ITALIC: Record<string, string> = { "𝑝": "p", "𝑛": "n", "𝛾": "γ", "𝛼": "α" };
const tidy = (s: string) =>
  s
    // Inline tags may split the notation, e.g. "N(p,</b>g<b>)" from old Symbol-font text.
    .replace(NOTATION, (_, t1, a: string, t2, t3, b: string, t4) =>
      `(${t1}${a === "a" ? "α" : a}${t2},${t3}${b === "g" ? "γ" : b === "a" ? "α" : b}${t4})`,
    )
    .replace(/[𝑝𝑛𝛾𝛼]/gu, (c) => MATH_ITALIC[c])
    .replace(/Clover (<\/b>)?g(<b>)? -detector/g, "Clover $1γ$2-detector")
    .replace(/”Federico II”/g, "“Federico II”")
    .replace(/Della Vedova/g, "Dalla Vedova")
    .replace(/Phys\. Rev\. C\. 00, 002800 \(2025<\/a>\)/g, "Phys. Rev. C (2025), accepted</a>");
const tidiedData: typeof rawData = JSON.parse(tidy(JSON.stringify(rawData)));
// Standardize editorial institution mentions, preserving publication records verbatim.
const namedData: typeof rawData = JSON.parse(JSON.stringify(tidiedData).replace(
  /Laboratori Nazionali del Gran Sasso|Gran Sasso National Laboratories|Gran Sasso (?:underground [Ll]aborator(?:y|ies)|[Ll]aborator(?:y|ies))|\bLNGS\b/g,
  "Gran Sasso National Laboratory",
));
const data = { ...namedData, pages: { ...namedData.pages, publications: tidiedData.pages.publications } };
// Keep additions separate from the pinned legacy import so reimports retain them.
export const archiveUpdated = updates.updated;
export const legacy = {
  ...data,
  pages: {
    ...data.pages,
    publications: {
      ...data.pages.publications,
      // slugSource keeps the untouched title so page addresses never change.
      records: [
        ...updates.publications.map((r) => ({ ...r, slugSource: r.titleHtml })),
        ...data.pages.publications.records.map((r, i) => ({
          ...r,
          slugSource: rawData.pages.publications.records[i].titleHtml,
        })),
      ],
    },
  },
  rates: [...data.rates, ...updates.rates],
};
export { basePath, asset, localHtml, plainTitle } from "./paths";

export type Experiment = (typeof data.experiments)[number] &
  ExperimentExtra & { name: string };
// Archive titles carry stray non-breaking spaces and an ASCII "a" for alpha.
const cleanTitle = (t: string) =>
  t.replace(/\u00a0/g, " ").replace(/\(a,/g, "(α,").replace(/\s*at IBF\s*$/, "").trim();
const experimentContent: Record<string, { title?: string; html: string; text: string; excerpt: string }> = experimentUpdates;
export const experiments: Experiment[] = data.experiments.map((e) => ({
  ...e,
  ...experimentContent[e.id],
  ...(EXPERIMENT_EXTRA[e.id] ?? { stage: "pp" }),
  // The import stores titles as HTML.
  title: cleanTitle(experimentContent[e.id]?.title ?? e.title),
  name: cleanTitle((experimentContent[e.id]?.title ?? e.title).replace(/<[^>]+>/g, "")),
  image: EXPERIMENT_EXTRA[e.id]?.image || e.image,
}));
export const experimentById = (id: string) =>
  experiments.find((e) => e.id === id);

export const newsTitles: Record<string, string> = {
  "184-borse-di-studio-2026":
    "INFN scholarships for undergraduate and master’s students",
  "183-news-villi-prize": "Jakub Skowronski receives the Villi Prize Mention",
  "181-lunanova-news": "LUNANOVA awarded an ERC Synergy Grant",
};

// Reaction labels come as HTML (<sup>13</sup>C), Unicode (¹³C) or plain (13C).
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export const reactionKey = (label: string) =>
  label
    .replace(/<[^>]+>/g, "")
    .replace(/[⁰-⁹¹²³]/g, (c) => String(SUPERSCRIPT.indexOf(c)))
    .replace(/\(a,/g, "(α,")
    .replace(/^d\(/, "2H(")
    .replace(/^D\(/, "2H(")
    .replace(/\s+/g, "")
    .toLowerCase();

/** The numerical rate table for an experiment's reaction, if LUNA supplied one. */
export const rateFor = (name: string) =>
  legacy.rates.find((r) => reactionKey(r.label) === reactionKey(name));

/** The experiment page for a reaction label, preferring the most recent campaign. */
export const experimentForReaction = (label: string) =>
  experiments.find((e) => reactionKey(e.name) === reactionKey(label));
