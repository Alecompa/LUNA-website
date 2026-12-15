---
name: LUNA
description: Public website of the Laboratory for Underground Nuclear Astrophysics, in a plain institutional style.
colors:
  carbone: "#222222"
  rosso-luna: "#af2f37"
  rosso-luna-deep: "#90272d"
  pearl: "#f7f6f6"
  silver-mist: "#ecebeb"
  white: "#ffffff"
  muted: "color-mix(in srgb, #222222 70%, #f7f6f6)"
  rule: "color-mix(in srgb, #222222 14%, #f7f6f6)"
  rule-strong: "color-mix(in srgb, #222222 32%, #f7f6f6)"
  red-tint: "color-mix(in srgb, #af2f37 12%, #ffffff)"
  on-dark-muted: "color-mix(in srgb, #f7f6f6 76%, #222222)"
typography:
  display:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.2vw, 52px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  display-hero:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 48px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  display-paper:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 42px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline-data:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline-small:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  section-title:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  result:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "clamp(19px, 1.8vw, 23px)"
    fontWeight: 500
    lineHeight: 1.4
  subhead:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
  prose-heading:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  item:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-emphasis:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 600
    lineHeight: 1.4
  ui:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
  nav:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.5
  tag:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  chart:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.2
  chart-small:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
rounded:
  r: "4px"
spacing:
  gutter: "32px"
  gutter-narrow: "20px"
  gap-sm: "16px"
  gap-md: "32px"
  gap-lg: "56px"
  section: "96px"
  section-narrow: "72px"
  page-end: "112px"
components:
  button-primary:
    backgroundColor: "{colors.rosso-luna}"
    textColor: "{colors.white}"
    rounded: "{rounded.r}"
    padding: "10px 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.rosso-luna-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.carbone}"
    rounded: "{rounded.r}"
    padding: "10px 20px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.carbone}"
    textColor: "{colors.white}"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbone}"
    rounded: "{rounded.r}"
    padding: "22px 20px"
  panel:
    backgroundColor: "{colors.silver-mist}"
    textColor: "{colors.carbone}"
    rounded: "{rounded.r}"
    padding: "32px"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbone}"
    rounded: "{rounded.r}"
    padding: "6px 12px"
    height: "38px"
  filter-active:
    backgroundColor: "{colors.carbone}"
    textColor: "{colors.white}"
    rounded: "{rounded.r}"
    padding: "6px 14px"
    height: "38px"
  page-head:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbone}"
    padding: "40px 0 44px"
---

# Design System: LUNA

## Overview

**Creative North Star: "The Usual"**

The site looks like a well-kept research institute page, on purpose. Convention is the commitment: a white header with the logo and a plain nav, a white page head with breadcrumbs, white cards with thin rules on a pale page, one red accent, one typeface. Nothing on the page competes with the science; real figures, reaction names, numbers and dates carry it.

Everything lives in one plain CSS file, `app/globals.css` (tokens at the top, then sections per component, then responsive, then print). There is no Tailwind, PostCSS or CSS-in-JS, and components carry no inline `style` attributes. A new page is built from the existing class vocabulary below; a new class is the exception and goes in the matching section of that file.

The site is exported as static HTML (`npm run export:html`), so every font and asset is self-hosted and nothing depends on a runtime service.

**Key Characteristics:**
- Pale Pearl page, white surfaces, hairline rules mixed from the text colour.
- One accent, Rosso LUNA, for links, the "Ongoing" status, key data marks and the primary button.
- One typeface (Hanken Grotesk), headings at 600, sentence case, no eyebrows or uppercase labels.
- Flat: no shadows, gradients, glows, blur or hover lifts. Hover changes colour or border only.
- 4px corners everywhere a corner shows.

## Colors

A fixed institutional palette from PRODUCT.md: near-black ink, one red, two pale greys and white. Every tint is a `color-mix` of these, never a new hue.

### Primary
- **Rosso LUNA** (#af2f37, `--red`): text links (`.text-link`, `.meta a`, `.prose a`), the primary button, the "Ongoing" status, focus outline, the measured edges and median line in charts, the hover colour of card and list titles. Hover on filled red is **Rosso LUNA deep** (#90272d, `--red-dark`).
- **Red tint** (`--red-tint`): the hovered row in the rate table. The rate plot's 1σ, 2σ and 3σ bands are 42%, 22% and 10% red mixed with white.

### Neutral
- **Carbone** (#222222, `--ink`): all text, the footer and the home hero background, the active filter, card borders on hover, `block-title` and `news-cards` top rules (2px).
- **Pearl** (#f7f6f6, `--bg`): the page background; also the text colour on dark (`--on-dark`).
- **Silver mist** (#ecebeb, `--panel`): quiet grouped blocks (`.panel`, `.collab`, `.join`, `.notice`), the open burning stage, table header rows.
- **White** (#ffffff, `--white`): header, page head, cards, fields, figure frames, tables.
- **Muted** (`--muted`, 70% ink): secondary text, captions, meta lines, completed status.
- **Rule** (`--rule`, 14% ink) for hairlines and card borders; **Rule strong** (`--rule-strong`, 32% ink) for field and filter borders and chart strokes.
- On dark: `--on-dark-muted` for secondary text and `--on-dark-rule` for dividers in the footer and hero.

### Named Rules
**The One Red Rule.** Rosso LUNA is the only accent. If something needs emphasis and is not a link, a primary action, "Ongoing" or a measured data mark, it gets weight or Carbone, not red.

**The Stages Are Words Rule.** Burning stages have no colours of their own. A stage is named in text (`StageTag`, `.tag`); data marks use the palette roles above.

## Typography

**Font:** Hanken Grotesk, variable 100 to 900, self-hosted from `app/fonts/` (latin and latin-ext subsets), falling back to Helvetica Neue, Helvetica, Arial and system-ui. Hanken has no Greek, so γ, α, σ, ω… come from a Greek-only subset of Manrope (`app/fonts/manrope-greek.woff2`, OFL), declared under the same family name; Hanken's own superscripts, arrows and math signs come from `hanken-grotesk-symbols.woff2`. One family for everything, including chart labels. Never set formulas in a math font: LaTeX and MathML in news and abstracts are converted to plain HTML by `lib/tex.ts`.

### Hierarchy
Every size in `app/globals.css` has a role below; a new size needs a role here first. The six core steps are tokens (`--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lg`, `--fs-body`, `--fs-sm`); the others are set where their block is styled.

- **Display** (600, line-height 1.08, `-0.01em`): `clamp(36px, 4.2vw, 52px)` for the page title in `PageHead` (`.h1`); `clamp(32px, 3.4vw, 48px)` for the home hero title; `clamp(30px, 3.4vw, 42px)` for publication titles, which run long.
- **Headline** (600, 1.2): 32px for section titles (`.h2`, `.feature`, `.box`, `.collab`), 28px below 980px; 30px for the reaction name on the rate page.
- **Section and card titles** (600): 26px panel headings; 24px reactions on experiment cards, timeline years and network cards; 22px quick links, news list titles, `.block-title` and inline fact figures; 20px `.h3`, news cards and rate sub-headings; 18px stage and question headings and the rate sidebar.
- **Result** (500, `clamp(19px, 1.8vw, 23px)`, 1.4): the key result sentence on experiment pages.
- **Lead** (400, 19px, muted, max 58ch): the sentence under a page title or in the hero; also list titles, aside cards and search.
- **Body** (400, 17px, 1.6): running text. Archive prose is 17px at 1.7, max 64ch; its headings step 26 / 24 / 21 / 18 / 16px. 16.5px (600) marks highlight and related-paper titles.
- **Interface**: 16px buttons and fact values; 15.5px (500) navigation, text links and journal or author lines; 15px meta, footer, filters, fields.
- **Label** (400, 14.5px, muted): captions, meta, `.where`, crumbs, stage temperatures. Status, tags and dates are 14px; status is 600.
- **Chart**: 13px (600) labels and 11px (500) mass numbers inside the network diagrams.

All headings are 600 with `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Numbers in tables, years and readouts use `font-variant-numeric: tabular-nums` (`.num`).

### Named Rules
**The Sentence Case Rule.** No uppercase labels, eyebrows or kickers above headings. A heading says what the section is; a muted line under it says more if needed.

## Layout

- **Shell:** `.shell` is `min(1200px, 100% - 2 × gutter)`, centred. Gutter 32px, 20px below 980px.
- **Vertical rhythm:** `.section` adds 96px above (72px below 980px); `.page-end` adds 112px at the bottom of a page's last shell. `PageHead` has 40px/44px padding and 56px margin below (28/32 and 40 below 980px).
- **Section head:** `.section-head` puts the heading (and an optional muted line, max 62ch) left and a `.text-link` right, baseline-aligned, 24px above the content.
- **Grids:** `.grid-2`, `.grid-3` (32px gap); card grids at 16px gap (`.exp-cards` and `.questions` auto-fit from 210px, `.inst-grid`, `.network-grid`, `.contact-grid`); two-column compositions at 56px gap (`.split` 1.4fr/1fr, `.feature` 1fr/1fr, `.facility` 7fr/5fr); `.detail` is content plus a 320px sticky aside at 72px gap.
- **Header:** sticky, white, 76px tall (64px below 980px); anchor scrolling is offset by `--header + 16px`.
- **Breakpoints:** 1180px (nav tightens, stages to 3 columns, highlight grid to 2, network chart stacks); 980px (menu toggle, all two- and three-column grids collapse to one, footer to 2 columns); 640px (stages and highlights to 1, publication thumbnails hidden, toolbars full width).
- **Measures:** body copy 54ch to 64ch; leads 58ch.

## Elevation & Depth

Flat. There is no `box-shadow` anywhere. Depth comes from tone and line: Pearl page, white surfaces with a 1px `--rule` border, Silver mist for quieter grouped blocks, Carbone for the footer and hero. Hover on a card darkens its border to Carbone; nothing moves.

**The Hairline Rule.** Separate things with a 1px `--rule` line or a change of surface, never a shadow. A 2px Carbone top rule marks a list group (`.block-title`, `.news-cards`, `.timeline`).

## Shapes

One radius, 4px (`--r`), on buttons, fields, filters, cards, panels, figure frames and photos. Lists and rows have no radius; they are divided by rules. No pills, no circles except the chart dot. Photos are cropped with `object-fit: cover` to fixed ratios (4:3, 16:10, 21:9); review figures are shown whole (`contain`) inside a white frame.

## Components

Shared React building blocks are in `app/components/ui.tsx`: `PageHead`, `Fig`, `Rx`, `StageTag`, `Status`. Use them before writing markup by hand.

- **PageHead** (`.page-head`, `.crumbs`, `.h1`, `.lead`): every page except home starts with it. Pass `crumbs` as `[label, href?]` pairs; the last one without `href` is the current page.
- **Buttons** (`.btn` plus a variant, grouped in `.actions`): `.btn-primary` (red, white text, hover deep red) for the one main action of a block; `.btn-secondary` (Carbone outline, fills Carbone on hover) for the alternatives; `.btn-inverse` only on the dark hero. 46px min height, 16px/600, optional lucide icon at 8px gap. In `.downloads` they shrink to 40px.
- **Text links:** `.text-link` (red, 600, underline on hover) for "See all" and onward links; `.back-link` (muted) for returning up; inline links inside prose are red and underlined.
- **Status and tags:** `Status` renders `.status` ("Completed", muted) or `.status.ongoing` ("Ongoing", red). `StageTag` renders `.tag` (muted 14px). Both are plain text, never chips.
- **Cards** (white, 1px rule, 4px, border to Carbone on hover, title to red on hover): `.exp-card` via `ExperimentCard` (status, reaction, stage and facility); `.highlight-card` (publication with thumbnail); `.question`, `.inst`, `.network-card`, `.contact-card`, `.aside-card`. Pick the one whose content matches; do not invent a new card for the same anatomy.
- **Lists and rows** (rule-divided, no box): `.list` (titled links with a muted line), `.exp-list` / `.exp-row`, `.pub-year` / `.pub-row`, `.related`, `.news-cards`, `.spec` and `.facts` (definition lists), `.timeline`.
- **Grouped blocks:** `.panel` (Silver mist, 32px) for a quiet aside such as the rate names; `.box` (white, two columns, 48px) for a feature call-out; `.collab` and `.join` for collaboration calls; `.notice` for a short caveat; `.result` (white box, 15px red heading such as "Key result", large 500-weight statement) at the top of experiment and publication pages.
- **Figures:** `Fig` wraps an image in `.fig-frame` (white, 14px padding, zoom on click via a `<dialog class="lightbox">`) with a muted caption and a `cite` line for the source. `cover` crops to 4:3; `photo` drops the padding.
- **Browse toolbars:** `.toolbar` holds `.filters` (outlined buttons with `aria-pressed`; pressed is Carbone filled) and `.fields` (`.field` inputs and selects, 38px). Follow with `.count`, and an `.empty-state` with a red reset button when nothing matches. Group results under `.block-title`.
- **Navigation:** sticky white header with the same groups as the footer: Research ▾ (Experiments, Facilities, Publications, Reaction rates, Theses), Collaboration ▾ (People and institutions, Work with us, News, About LUNA), Contact and a search icon. Groups are click-to-open disclosure buttons (`.nav-group-btn`, `aria-expanded`) whose `.nav-menu` is a flat white panel with a rule-strong border, no shadow; Escape and outside clicks close it. Items are 15.5px/500; the group holding the current page is red with a 2px underline at 8px offset, and the current item in its menu is red. Below 980px a 44px outlined `.menu-toggle` (lucide `Menu`/`X`) opens a full-width stacked menu in which each group is a titled section. The groups live in `app/components/header.tsx`; keep them in step with the footer. The footer is Carbone with four columns.
- **Data views:** `.stages` (six-column burning-stage strip, open stage in Silver mist), `.net` (reaction network SVG plus a 340px info column), `.rate-workspace` / `.chart` (rate page: uncertainty relative to the median as nested 1σ/2σ/3σ bands, then the full table). Their strokes and fills use only palette roles: rule-strong for default, red for measured, Carbone for active, muted dashed for planned.
- **Focus:** every interactive element gets the global `:focus-visible` outline, 2px Rosso LUNA at 3px offset. Do not remove it.

### Archive HTML
Imported archive text is rendered only through `LegacyContent` (`app/components/legacy-content.tsx`), which wraps it in `.prose.legacy-content`, rewrites asset paths to local ones, and re-levels the headings so the highest heading in the HTML becomes `h{level}`. Set `level` to one below the heading the content sits under: default `2` directly under the page `h1` (news, experiment and publication bodies, work with us); `3` under a section `h2` (facilities "future" block, archive browser); `4` inside a card titled with `h3` (network cards). Add `className="archive"` for the denser archive listing style.

### Images
Images are never shown larger than their own pixel width: figures (`Fig`), experiment photos (`.detail-photo`) and article covers render at natural size, capped by their column. A low-resolution archive image therefore stays small and sharp, and grows on its own when replaced by a larger file. Photos that fill a frame (hero, cards, facility and wide photos) should be at least 1800 px wide for the hero and 800 px for cards. The home hero picks one of `HERO_PHOTOS` (`lib/content.ts`) at random on each load. The hero (`.hero`) is the photo at full width, at least 480px and 74% of the window tall, with the title, lead and actions on a solid Carbone label (`.hero-label`, 520px wide, 4px top corners) resting on its bottom edge at the shell's left edge, so text never sits on the photo itself; below 980px the photo comes first at 4:3 and the label follows at full width. Choose hero photos whose subject is not in the lower left. Do not restyle archive markup inline; adjust `.prose` rules in `globals.css`.

## Do's and Don'ts

### Do:
- **Do** take colours from the tokens (`--ink`, `--red`, `--red-dark`, `--bg`, `--panel`, `--white`, `--muted`, `--rule`, `--rule-strong`) and mix any tint from #222222, #af2f37 or #f7f6f6.
- **Do** start every inner page with `PageHead`, wrap content in `.shell`, space sections with `.section`, and end with `.page-end`.
- **Do** reuse an existing card, list or block class before adding one; add new rules to the matching section of `app/globals.css`.
- **Do** write status and stage as text: `Status` and `StageTag`.
- **Do** use lucide-react for icons (menu, close, chevrons, download, external arrow) at the size of the text they sit with.
- **Do** write reactions with `Rx` so mass numbers are superscripts.
- **Do** render archive HTML with `LegacyContent` and the right `level`.
- **Do** run `npm run export:html` (content checks, static build, link check) before publishing.

### Don't:
- **Don't** add shadows, gradients, glows, blur, hover lifts, scaling or animated transitions; hover changes colour or border only.
- **Don't** use eyebrows, kickers or uppercase labels above headings.
- **Don't** use pills, chips or coloured badges for status or stage, and don't give burning stages their own hues.
- **Don't** introduce a second typeface, a webfont service or any runtime CDN asset.
- **Don't** use a radius other than 4px.
- **Don't** add inline `style` attributes, Tailwind classes or CSS-in-JS.
- **Don't** use emoji or Unicode glyphs as icons, or an icon set other than lucide-react.
