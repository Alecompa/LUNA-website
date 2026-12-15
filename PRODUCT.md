# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: nuclear astrophysicists and stellar modellers (inside and outside the collaboration) who come for LUNA's results: experiments, publications and thermonuclear reaction-rate tables they can use in their own models.

Secondary, served with the same information but without assuming expertise: prospective students, postdocs and groups who may join; funders (INFN and other agencies), press and interested non-specialists.

## Product Purpose

The public website of LUNA (Laboratory for Underground Nuclear Astrophysics) at the INFN Laboratori Nazionali del Gran Sasso. It presents the collaboration's measurements of the nuclear reactions that power stars and make the elements, and gives direct access to the results.

Success: within seconds of arriving, a visitor can (1) get to results and data: experiments, publications and reaction rates, and (2) see what is happening now: experiments currently running, the latest paper and news.

## Positioning

LUNA was the first deep-underground accelerator laboratory (1991), under 1.4 km of rock at Gran Sasso, where the cosmic-ray background is about a million times lower than at the surface. That lets it measure fusion cross sections at or near the energies at which the reactions actually happen in stars, instead of extrapolating from higher energies.

## Operating Context

Scientists arrive from papers, talks, citation links and searches, often looking for one reaction, rate table or publication. Students and funders arrive from INFN and university pages. The site is maintained by collaboration members, not a web team.

## Capabilities and Constraints

- Next.js project exported as fully static HTML (`npm run export:html`), hosted on institutional static hosting (domain root or a sub-path via `NEXT_PUBLIC_BASE_PATH`) and on Vercel for testing. No server, CDN or external font service at runtime: every font and asset must be self-hosted.
- Must stay simple and easy to maintain by non-specialists; content lives in `content/` and `lib/content.ts`.
- Pages: home, about, experiments (+ detail), facilities, publications (+ one page per paper), reaction rates (client-side explorer with downloads), collaboration, news, theses, work with us, contact. Page structure and interactive tools may change in the redesign.
- Open: new photography will be sourced later; review figures need reuse permission before public release (see docs/REDESIGN.md).

## Brand Commitments

- Fixed palette: #222222 text (Carbone), #AF2F37 accent (Rosso LUNA), #F7F6F6 background (Pearl), #ECEBEB panels (Silver mist). Burning-stage hues encode data only.
- The current LUNA logo stays (`public/logo_v5h.png`, `public/logo_v5h_dark.png`); small refinements allowed.
- Requested register: modern, simple, professional and classic; no showy or overused animations and transitions.

## Evidence on Hand

- 98 publications with summaries and figures, experiment records and statuses, reaction-rate tables: `content/imported/legacy.json`, `content/updates.json`, `lib/content.ts`.
- Review figures in `public/media/figures/`, photos in `public/media/photos/`, institution logos in `public/images/institutions/`, news in `content/articles/`.
- Do not invent results, numbers, partners or quotes.

## Product Principles

1. Results first: experiments, publications and rates are never more than one click away.
2. Show the science, not decoration: real figures, data and facts carry the pages.
3. Readable by a specialist, followable by a newcomer.
4. Every page survives a static export and can be maintained by the collaboration.
