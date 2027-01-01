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

## Trial extras (branch `trial/extras-and-explorers`, 27 December 2026)
- **Flashcard scheduling**: `src/scripts/schedule.js` uses ts-fsrs. Each card comes back on a date (missed: tomorrow; known: a few days, then longer), never later than two days before the first paper in `exams.json`. Saved per deck under `gcsesci-cards-<topic>` (the board builds rewrite the prefix). On first use it carries over a student's old box data from `gcsesci-deck-<topic>`. The flashcards index shows "N due today" for decks a student has started (`src/scripts/due.js`).
- **Explorers**: interactive graphs on three AQA topic pages and any IGCSE topic with the same slug (`src/lib/explorers.ts`, `src/components/Explorer.astro`, `src/scripts/explorers.js`). JSXGraph is vendored in `public/vendor/jsxgraph-<version>/` and loads only when opened. Wording is the site's own, flagged "being checked by our tutor".
- **Physics equations**: typeset at build time with KaTeX (`src/lib/tex.ts`, keyed by the plain-text equation in `subject.ts`; an equation with no entry shows as text). AQA section only.
- **Font**: Atkinson Hyperlegible is served from `public/fonts/` instead of Google Fonts, so pages make no third-party font requests. The privacy page says so.
- **Exam dates**: calendar files at `/<subject>/exam-dates/separate.ics` and `combined.ics` (IGCSE: `exams.ics`), all-day events built from `exams.json`.
- **Practice and flashcards**: a short confetti burst at the end (`src/scripts/extras.js`), skipped for reduced-motion devices.
- **Home screen**: `public/site.webmanifest` and a 512 px icon.
- Do not put board names in `src/scripts/explorers.js` or keep vendored libraries under `src/`: the board builds run `replace.json` over `src/`.

## Oak quick quizzes (branch `oak-quizzes`; question data added 1 January 2027, not yet live)
- Topic pages show a short, instantly marked quiz when `quizzes.json` holds questions for that topic slug (`src/components/TopicQuiz.astro`, `src/lib/quiz.ts`, `src/scripts/quiz.js`). With no data the page is unchanged.
- The questions are Oak National Academy's, under the Open Government Licence v3.0, brought in by hand with `scripts/oak_import.py` (three steps: `fetch`, `suggest`, `build`; run it with `--help`). Subject for this site: `science`, key stage 4.
- Only text-only multiple-choice questions from lessons Oak marks as licence-compatible are kept. Anything with an image is dropped.
- The API key is read from a file outside the repo (`--key-file`) or the `OAK_API_KEY` environment variable. It is never committed and is not needed on Netlify. The download cache `.oak-cache/` is ignored by git.
- Oak has one `science` subject at key stage 4, so there is one fetch and three hand-written maps, one per AQA section (`scripts/oak-map-biology.json`, `-chemistry.json`, `-physics.json`; `suggest` only gives a first guess). Rebuild each: `python3 scripts/oak_import.py build --subject science --map scripts/oak-map-<subject>.json --out boards/<subject>/data/quizzes.json`. `src/data/quizzes.json` stays empty, so the home build and the IGCSE sections show no quiz.
- More than half of Oak's science lessons are flagged restricted and are left out: Biology 9 of 28 topics have a quiz, Chemistry 20 of 34, Physics 26 of 36. The physics map leaves out lesson variants written in other boards' notation.
- A map entry is an Oak unit slug, or `unit-slug::pattern` to keep only the lessons of that unit whose title matches the pattern (a regular expression, case ignored). Oak's units are broad, so most entries use a pattern.
- Only exit-quiz questions are used (add `--starter` to `build` for starter quizzes too). A topic with fewer than five usable questions gets no quiz.
- Notes from the first real fetch (1 January 2027): Oak refuses Python's default User-Agent; `limit` is 100 at most and counts lesson rows; for science the subject-wide question list is empty, so the script asks lesson by lesson. The allowance is 1,000 requests per period.
