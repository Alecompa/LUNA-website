// BibTeX for papers that INSPIRE-HEP does not list, built from the archive
// record in the same style as INSPIRE's export (first author and others).

const GREEK: Record<string, string> = {
  α: "alpha", β: "beta", γ: "gamma", δ: "delta", ν: "nu", σ: "sigma", μ: "mu", ω: "omega",
};

/** Plain title to BibTeX: isotopes as $^{22}$Ne, Greek as math, case kept. */
const texTitle = (title: string) =>
  title
    .replace(/[αβγδνσμω]/g, (c) => `{$\\${GREEK[c]}$}`)
    .replace(/(^|[\s(),/+-])(\d{1,3}(?:,\d{1,3})*)(?=[A-Z][a-z]?(?:[\s(),+/-]|$))/g, "$1$^{$2}$");

export type PublishedReference = {
  titleHtml: string;
  doi: string;
  journal: string;
  journalAbbreviation: string;
  volume: string;
  issue: string;
  pages: string;
  year: string;
  authors: { given: string; family: string }[];
  type: string;
  date?: string;
  collaboration?: string;
  collaborationSource?: string;
  collaborationNote?: string;
};

/** Use the complete publisher author list and structured reference fields. */
export function publishedBibtexFor(p: PublishedReference, key: string, arxiv?: string) {
  const title = p.titleHtml.replace(/<[^>]+>/g, "");
  const fields: [string, string | undefined][] = [
    ["author", p.authors.map(a => `{${a.family}}, ${a.given}`).join(" and ")],
    ["collaboration", p.collaboration],
    ["title", `{${texTitle(title)}}`],
    ["doi", p.doi],
    [p.type === "proceedings-article" ? "booktitle" : "journal", p.journalAbbreviation],
    ["volume", p.volume],
    ["number", p.issue || undefined],
    ["pages", p.pages.replace(/–/g, "--").replace(/(?<=\d)-(?=\d)/g, "--")],
    ["year", p.year],
    ["eprint", arxiv],
    ["archivePrefix", arxiv ? "arXiv" : undefined],
  ];
  return `@${p.type === "proceedings-article" ? "inproceedings" : "article"}{${key},\n${fields.filter(([,v]) => v).map(([k,v]) => `    ${k} = "${v}"`).join(",\n")}\n}`;
}

/** "M. P. Takács" to "Takács, M. P.". */
const surnameFirst = (name: string) => {
  const parts = name.trim().split(/\s+/);
  const i = parts.findIndex((p) => !/^(?:[A-Z][a-z]?\.-?)+$/.test(p));
  if (i <= 0) return name.trim();
  return `${parts.slice(i).join(" ")}, ${parts.slice(0, i).join(" ")}`;
};

const ascii = (s: string) => s.normalize("NFKD").replace(/[^A-Za-z]/g, "");

export type BibSource = {
  title: string;
  authors: string[];
  collaboration: boolean;
  journal: string;
  year: string;
  doi?: string;
  href?: string;
};

export function bibtexFor(p: BibSource, used: Set<string>) {
  const first = p.authors[0] ? surnameFirst(p.authors[0]) : "";
  const word = ascii(p.title.split(/\s+/).find((w) => /^[A-Za-z]{4,}$/.test(w)) ?? "").toLowerCase();
  let key = `${p.collaboration ? "LUNA" : ascii(first.split(",")[0]) || "LUNA"}:${p.year}${word.slice(0, 6)}`;
  while (used.has(key)) key += "x";
  used.add(key);

  const journal = p.journal.replace(/\s*·\s*Published.*$/, "").trim();
  // "Phys. Rev. C 109, 064627 (2024)", "Astroparticle Physics 89 (2017) 57"
  const a = journal.match(/^(.+?),?\s+(\d+)\s*,\s*([A-Za-z]?\d[\w.-]*)/);
  const b = journal.match(/^(.+?),?\s+(\d+)\s+\(\d{4}\)\s+([A-Za-z]?\d[\w.-]*)/);
  // "Physics Letters B482 (2000) 43": the series letter is part of the journal name.
  const c = journal.match(/^(.+?\s[A-Z])(\d+)\s+\(\d{4}\)\s+([A-Za-z]?\d[\w.-]*)/);
  const m = a ?? b ?? c;
  // An erratum's archive link points to the original paper: its DOI would cite the wrong article.
  const erratum = /^Erratum/i.test(p.title);
  const fields: [string, string | undefined][] = [
    ["author", first && `${first}${p.authors.length > 1 ? " and others" : ""}`],
    ["collaboration", p.collaboration ? "LUNA" : undefined],
    ["title", `{${texTitle(p.title)}}`],
    ["doi", erratum ? undefined : p.doi],
    ["journal", m ? m[1].replace(/,$/, "") : journal.replace(/\s*\(\d{4}\)\s*$/, "")],
    ["volume", m?.[2]],
    ["pages", m?.[3]],
    ["year", p.year],
    ["url", p.doi && !erratum ? undefined : p.href],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `    ${k} = "${v}"`)
    .join(",\n");
  return `@article{${key},\n${body}\n}`;
}
