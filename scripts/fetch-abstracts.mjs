// Fetch abstracts for the publication list from INSPIRE-HEP (metadata CC0)
// and store them in content/abstracts.json, so the static build stays offline.
// Run again after adding papers: `npm run fetch:abstracts`.
// Matches by DOI when the journal link carries one, otherwise by exact title,
// and only accepts a record whose title matches the archive title.
import fs from "node:fs";

const OUT = "content/abstracts.json";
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

const FIELDS = "titles,abstracts,dois,arxiv_eprints,publication_info";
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

const out = {};
let found = 0;
for (const r of records) {
  const title = plain(r.titleHtml);
  const k = key(r.titleHtml);
  if (existing[k]) { out[k] = existing[k]; found++; continue; }
  const link = (r.parts[0] || "").match(/href="([^"]+)"/)?.[1] ?? "";
  const doi = decodeURIComponent(link).match(/10\.\d{4,9}\/[^\s"?#]+/)?.[0];
  let hits = doi ? await search(`doi:"${doi}"`) : [];
  if (!hits.length) hits = await search(`t "${title.replace(/"/g, "")}"`);
  // Reaction notation rarely matches INSPIRE's LaTeX titles: fall back to the plain words.
  if (!hits.length) {
    const words = title.replace(/[^A-Za-z\s-]/g, " ").split(/\s+/).filter((w) => w.length > 3);
    if (words.length >= 3) hits = await search(`t ${words.join(" and t ")} and date ${r.year}`);
  }
  await sleep(400);
  const want = words(title);
  const hit = hits.find((h) => h.titles?.some((t) => similar(want, words(t.title)) >= 0.75));
  // Prefer the author-supplied arXiv abstract; otherwise the first one.
  const abs = hit?.abstracts?.find((a) => /arxiv/i.test(a.source ?? "")) ?? hit?.abstracts?.[0];
  if (!abs) { console.log(`  no abstract: ${r.year} ${title.slice(0, 80)}${hit ? " (record found)" : ""}`); continue; }
  out[k] = {
    abstract: abs.value.replace(/\s+/g, " ").trim(),
    source: abs.source ?? "",
    doi: hit.dois?.[0]?.value,
    arxiv: hit.arxiv_eprints?.[0]?.value,
  };
  found++;
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
console.log(`Abstracts: ${found} of ${records.length} publications.`);
