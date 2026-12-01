# sciencegcsetutor.com

Free AQA GCSE science revision site (higher tier) with Sam as the tutor. Static Astro site on Netlify.

- `/` is the science home; `/biology/`, `/chemistry/` and `/physics/` are the subject sections. Each covers the separate GCSE (8461, 8462, 8463) and that subject's Combined Science: Trilogy (8464) papers.
- `src/` is shared by every section. `src/data/site.json` (sub `science`) builds the home and the shared pages (tutors, about, privacy, terms, report, 404, thank-you).
- `boards/<subject>/` holds each section's data (`data/` from `scripts/export.py`), `exams.json`, `boundaries.json`, `site.config.json` (its `site` block becomes that section's `site.json`) and `replace.json` (storage-key prefix; Biology and Chemistry delete the Physics equations page).
- Subject facts (paper split, required practicals, physics equations, papers AQA has withdrawn) are in `src/lib/subject.ts`.
- `public/img/` holds the WebP crops for all three banks; `public/tutors/sam.webp` is Sam's photo.

## IGCSE sections

- `/igcse-edexcel/` (Pearson Edexcel International GCSE 4BI1, 4CH1, 4PH1) and `/igcse-cambridge/` (Cambridge IGCSE 0610, 0620, 0625) each have a board home (`src/pages/<section>/index.astro`, `src/components/IgcseHome.astro`) and three subject sections under `/<section>/<subject>/`.
- Their data and config are in `boards/<section>/<subject>/` (`site.config.json` with an `ig` block that drives the wording, `exams.json`, `boundaries.json`, `topics.json`, `replace.json`, `data/`).
- They share the page and library overrides in `boards/_igcse/overrides/src/` (copied over `src/` for those sections only, before the replacements). The AQA pages are not affected by them.
- A section is built only when `boards/<section>/<subject>/data/questions.json` exists.
- Export: `python3 scripts/make_topics_igcse.py --bank "<Question Bank>" --out boards/<section>/<subject>/topics.json`, then `python3 scripts/export.py --bank "<Question Bank>" --topics boards/<section>/<subject>/topics.json --config boards/<section>/<subject>/site.config.json --out boards/<section>/<subject>/data`, then `python3 scripts/webp_all.py "<Question Bank>"`.
- IGCSE flashcard decks: `python3 scripts/adapt_decks.py` writes `boards/<section>/<subject>/decks/*.json` from the hand-written cards in `scripts/igcse_cards/<subject>.py` (each card names its Edexcel and Cambridge topic code) plus the AQA cards whose term is named in that board's specification text (wrong matches are listed in `DROP`). Edit the cards there, not the JSON. All decks are `checked: false`.
- IGCSE calculations (`/calculations/`, physics `/equations/`): `boards/_igcse/overrides/src/lib/calcs.ts`. Questions, mark schemes and examiner reports there are © Pearson Education Ltd or © Cambridge University Press & Assessment.

## Build

    npm install
    npm run build        # node scripts/build.mjs -> dist/

`scripts/build.mjs` builds the home first, then each subject in `.build/<subject>`, moving it under `dist/<subject>/` and prefixing its internal links, and writes one sitemap.

## Updating

When AQA publishes the June 2026 papers (after the secure period), rebuild the three banks, re-run `scripts/export.py` for each subject into `boards/<subject>/data`, convert the new crops with `scripts/webp_all.py`, and update `exams.json` and `boundaries.json` each year.

Question papers, mark schemes and examiner reports © AQA. Site © aleveltutors.online Limited (company 14401016).
