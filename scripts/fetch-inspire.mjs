// Fetch abstracts and BibTeX for the publication list from INSPIRE-HEP
// (metadata CC0) and store them in content/inspire.json, so the static build
// stays offline. Run again after adding papers: `npm run fetch:inspire`.
// Entries already stored are kept; delete one to fetch it again.
// Matches by DOI when the journal link carries one, otherwise by exact title,
// and only accepts a record whose title matches the archive title.
import fs from "node:fs";

const OUT = "content/inspire.json";
const legacy = JSON.parse(fs.readFileSync("content/imported/legacy.json", "utf8"));
const updates = JSON.parse(fs.readFileSync("content/updates.json", "utf8"));
const records = [...updates.publications, ...legacy.pages.publications.records];
const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};

const plain = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
/** The lookup key shared with lib/publications.ts. */
export const key = (title) => plain(title).toLowerCase().replace(/[^a-z0-9]/g, "");
// Word sets for comparing archive and INSPIRE titles (Greek, markup, LaTeX differ).
const STOP = new Set(["the", "and", "for", "with", "from", "via", "its", "new"]);
const words = (t) =>
  new Set(
    t.replace(/\$[^$]*\$/g, " ").replace(/\\[a-z]+/gi, " ").replace(/<[^>]+>/g, " ")
      .toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)),
  );
const similar = (a, b) => {
  const common = [...a].filter((w) => b.has(w)).length;
  return common / Math.max(a.size, b.size, 1);
};

const FIELDS = "control_number,titles,abstracts,dois,arxiv_eprints";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function search(q) {
  const url = `https://inspirehep.net/api/literature?size=5&fields=${FIELDS}&q=${encodeURIComponent(q)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "luna-website-abstracts/1.0" } });
    if (res.status === 429) { await sleep(6000); continue; }
    if (!res.ok) return [];
    return (await res.json()).hits.hits.map((h) => h.metadata);
  }
  return [];
}

async function bibtex(id) {
  const res = await fetch(`https://inspirehep.net/api/literature?q=recid:${id}&format=bibtex`, {
    headers: { "User-Agent": "luna-website-inspire/1.0" },
  });
  return res.ok ? (await res.text()).trim() : undefined;
}

async function find(r, prev) {
  const title = plain(r.titleHtml);
  const link = (r.parts[0] || "").match(/href="([^"]+)"/)?.[1] ?? "";
  const doi = prev?.doi ?? decodeURIComponent(link).match(/10\.\d{4,9}\/[^\s"?#]+/)?.[0];
  let hits = doi ? await search(`doi:"${doi}"`) : [];
  if (!hits.length && prev?.arxiv) hits = await search(`arxiv:${prev.arxiv}`);
  if (!hits.length) hits = await search(`t "${title.replace(/"/g, "")}"`);
  // Reaction notation rarely matches INSPIRE's LaTeX titles: fall back to the plain words.
  if (!hits.length) {
    const w = title.replace(/[^A-Za-z\s-]/g, " ").split(/\s+/).filter((x) => x.length > 3);
    if (w.length >= 3) hits = await search(`t ${w.join(" and t ")} and date ${r.year}`);
  }
  await sleep(400);
  const want = words(title);
  return hits.find((h) => h.titles?.some((t) => similar(want, words(t.title)) >= 0.75));
}

const out = {};
let withAbstract = 0;
let withBibtex = 0;
for (const r of records) {
  const title = plain(r.titleHtml);
  const k = key(r.titleHtml);
  const prev = existing[k];
  let entry = prev;
  if (!prev || !("inspire" in prev)) {
    const hit = await find(r, prev);
    entry = { ...prev };
    if (!prev) {
      // Prefer the author-supplied arXiv abstract; otherwise the first one.
      const abs = hit?.abstracts?.find((a) => /arxiv/i.test(a.source ?? "")) ?? hit?.abstracts?.[0];
      if (abs) Object.assign(entry, { abstract: abs.value.replace(/\s+/g, " ").trim(), source: abs.source ?? "" });
    }
    if (hit) {
      entry.inspire = hit.control_number;
      entry.doi ??= hit.dois?.[0]?.value;
      entry.arxiv ??= hit.arxiv_eprints?.[0]?.value;
      entry.bibtex = await bibtex(hit.control_number);
      await sleep(400);
    }
  }
  if (!entry.abstract && !entry.bibtex) { console.log(`  not on INSPIRE: ${r.year} ${title.slice(0, 80)}`); continue; }
  out[k] = entry;
  if (entry.abstract) withAbstract++;
  if (entry.bibtex) withBibtex++;
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
console.log(`Of ${records.length} publications: ${withAbstract} abstracts, ${withBibtex} BibTeX records.`);
