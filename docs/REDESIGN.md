# 2026 redesign

Same Next.js static export, new information architecture (branch `redesign/modern-site`) and, from December 2026, a plain institutional visual system (branch `redesign/institute`).

## Site map

| Route | Content |
| --- | --- |
| `/` | Hero, shortcuts to publications, reaction rates and experiments, ongoing experiments, latest papers, rates, why underground, news, collaboration |
| `/about/` | Gamow window, underground background, burning stages with their reaction networks (`?network=cno#networks` opens one), timeline, open questions |
| `/experiments/`, `/experiments/[id]/` | Filter by burning stage and facility; detail pages with key result, facts panel, review figures and linked papers |
| `/facilities/` | Bellotti IBF, LUNA 400 kV, LUNA 50 kV with specifications; merges the old `/resources/50-kv`, `/resources/400-kv` and `/experiments/future` pages |
| `/publications/`, `/publications/[slug]/` (journal-style page with abstract and BibTeX from INSPIRE-HEP, `npm run fetch:inspire`; all papers at `/publications/luna-publications.bib`) | One page per paper (98) with figure, summary, authors, related experiment; the Nature deuterium story lives on its paper page |
| `/reaction-rates/` | Rate page: reference and downloads, uncertainty relative to the median, full table; `?rate=<id>` opens a rate; catalogue-only reactions link to their experiment |
| `/collaboration/` | Institutions parsed from the archive, networks (merges `/network/`) |
| `/theses/`, `/work-with-us/`, `/news/`, `/contact/` | Restyled archive content |

Removed: the placeholder `/blog/` science story, the duplicated Markdown experiment write-ups (`content/experiments/`), unused shadcn components and dependencies. Old internal links to merged pages are rewritten in `lib/paths.ts`.

## Where content lives

- `content/imported/legacy.json`, `content/updates.json`: archive and additions (unchanged).
- `lib/content.ts`: editorial layer: burning stages, figure registry, facility specs, timeline, open questions, per-experiment and per-publication enrichment (key results, energies, techniques, summaries, figure links). Publication enrichment matches titles with regular expressions, so a re-import keeps working.
- `lib/publications.ts`: builds slugs, topic tags and the publication model.
- `lib/people.ts`: parses the collaboration page into institutions.
- `public/media/figures/`: figures extracted from the two reviews below; `public/media/photos/`: web-sized photos (WebP).

Facts and figures come from:

- A. Guglielmetti et al., *Reactions in Stars Measured in Underground Laboratories*, Oxford Research Encyclopedia of Physics (2026), doi:10.1093/9780197851753.003.0170
- M. Aliotta et al., *Exploring Stars in Underground Laboratories*, Annu. Rev. Nucl. Part. Sci. 72 (2022) 177

Every figure carries a caption and source credit. **Before public release, confirm reuse permission for the review figures** (OUP and Annual Reviews hold the copyright of the published versions; several Annual Reviews figures are themselves “adapted with permission”). Swapping a figure is a one-line change in `FIGURES`.

## Design system

Full reference for maintainers: `DESIGN.md` at the repository root.

Plain, institutional and print-like: white cards on a pale page, one red accent, one typeface, no decoration. It is meant to be easy to keep consistent: new pages should reuse the classes below instead of adding new styles.

- **Palette (fixed):** `#222222` text, footer and dark hero; `#AF2F37` accent (hover `#90272D`); `#F7F6F6` page; `#ECEBEB` panels; `#FFFFFF` cards, tables and fields. Muted text and rules are mixed from the text colour (`--muted`, `--rule`). There are no per-stage colours: stages are named in text.
- **Type:** Hanken Grotesk (variable, self-hosted in `app/fonts/`, OFL); Greek letters from a matching Manrope subset under the same family name. Formulas are converted to plain HTML by `lib/tex.ts` (no KaTeX). Body 17 px, headings 600 weight, no uppercase labels or eyebrows.
- **Styles:** a single plain CSS file, `app/globals.css`, with tokens at the top and sections per component. No Tailwind, PostCSS or CSS-in-JS, and no inline `style` attributes in components.
- **Motion:** none beyond colour changes on hover. No hover lifts, glows, gradients, blur or animated diagrams.
- **Icons:** lucide-react only: menu, close, chevrons, download, and an arrow on external links.
- **Status:** "Ongoing" is set in the accent colour; "Completed" is plain text.

Shared building blocks live in `app/components/ui.tsx` (`PageHead`, `Fig`, `Rx`, `StageTag`, `Status`). Archive HTML goes through `LegacyContent`, which re-levels its headings to fit the page outline (`level` prop).

## Checks

`npm run export:html` runs the content checks, the static build and the link check, and writes `exports/luna-website-html.zip`.

## Search, feeds and citations

- **Search** (`/search/`): Pagefind indexes the exported HTML after every `npm run build` (the `postbuild` script) and searches in the browser. Only `<main>` is indexed; breadcrumbs and status rows carry `data-pagefind-ignore`. In `npm run dev` there is no index, and the page says so.
- **RSS**: `/news/feed.xml` and `/publications/feed.xml` (latest 30). Feed links need the public address: set `NEXT_PUBLIC_SITE_URL` when the site moves to its final domain (default: the Vercel testing address).
- **BibTeX**: `content/inspire.json` holds INSPIRE-HEP abstracts and BibTeX, fetched with `npm run fetch:inspire` (stored entries are kept; delete one to refetch). Papers INSPIRE does not list get an entry built from the archive record (`lib/bibtex.ts`). `npm run typecheck` and `npm run lint` should both be clean.
