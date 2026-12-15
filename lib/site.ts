import data from "@/content/imported/legacy.json";
import updates from "@/content/updates.json";
import { EXPERIMENT_EXTRA, type ExperimentExtra } from "./content";
// Keep additions separate from the pinned legacy import so reimports retain them.
export const archiveUpdated = updates.updated;
export const legacy = {
  ...data,
  pages: {
    ...data.pages,
    publications: {
      ...data.pages.publications,
      records: [...updates.publications, ...data.pages.publications.records],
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
export const experiments: Experiment[] = data.experiments.map((e) => ({
  ...e,
  ...(EXPERIMENT_EXTRA[e.id] ?? { stage: "pp" }),
  // The import stores titles as HTML.
  title: cleanTitle(e.title),
  name: cleanTitle(e.title.replace(/<[^>]+>/g, "")),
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
