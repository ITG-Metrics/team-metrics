# team-metrics
Team scorecards: Dillon (index.html) and Jim (jim.html).
https://itg-metrics.github.io/team-metrics/

## Files
- `index.html`, `jim.html`: the page code (layout, charts, translations).
- `data/dillon.js`, `data/jim.js`: each team's data and the "Snapshot of ..." line.
- `data/market-leaders.js`: market leaders table, shared by both pages.
- `vendor/d3.min.js`: chart library, shared by both pages.

A data refresh only needs to change the files in `data/`:
- `python3 tools/set_data.py data/dillon.js --export out/` writes the current data to CSVs.
- `python3 tools/set_data.py data/dillon.js metrics=metrics.csv weekly=weekly.csv last30=last30.csv prev_pull=prev_pull.csv --stamp "May 22, 2026" "Nov 14, 2026" "Nov 16, 2026"` replaces those datasets (same for `data/jim.js`; `data/market-leaders.js market=market.csv`).

Code changes go straight into index.html and jim.html (they are the current code).
If the pages are ever rebuilt whole with the old builder, run
`python3 tools/split_page.py index.html:dillon jim.html:jim` afterwards to split them again.

## Scorecard look (Dec 21, 2026)
`scorecard-version.js` is the switch, one word per page: `dillon` and `jim`, each `'polished'` or `'classic'`. The new look is
`scorecard-polish.css`, scoped to `html.pol`; it only changes styling, never data or page code. One device only: add
`?version=polished`, `?version=classic` or `?version=auto` to the address.

## Inbox (automatic updates, Nov 17, 2026)
Drop the Tampermonkey CSVs in `inbox/` on github.com and `.github/workflows/inbox.yml` runs `tools/ingest.py`:
BP-Ontrac pull → both team pages + market leaders + `data/market.json`; Medallia surveys → Feedback; QC progress → Monthly QCs.
Each file is checked first; a bad file changes nothing and the reason goes to `inbox/LAST_RUN.md`.
Repeats (account numbers) and roster files are refused.

`data/market.json` here is the Tech Metrics page's data (market-metrics fetches `/team-metrics/data/market.json`
and falls back to its own copy). A roster refresh must write this file too.

## Training course: three looks (Dec 21, 2026)
`course-version.js` is the switch, for the English and Spanish course: `'polished'` (new styling), `'new'` (December update, earlier
styling) or `'classic'` (before the update). Change the word and commit; the site follows within about 10 minutes. Lessons, progress and
exam results are shared by all three. One device only: `training.html?version=polished`, `?version=new`, `?version=classic`, or
`?version=auto` to stop.
- Lessons in parts (`PARTS` in `course-v2.js`): Next/Previous, the side arrows and the phone's bottom bar go through every part before leaving the lesson.
- Phone version of the polished look: `course-phone.css`, `course-phone.js` (below 1100px only). Switch: `RF_PHONE='new'` or `'old'` in `course-version.js`; one device: `?phone=new`, `?phone=old`, `?phone=auto`.
- Desktop course pictures are links (`pics()` in `course-v3.js`): they open the earliest lesson in that course that isn't done, or the first one when all are done.
- Language, dark mode and field tools controls (polished): `ctl()` in `course-v3.js`. They press the original controls, which are hidden.
- Landing video (polished only): `training-vid/landing.mp4`, `landing-phone.mp4`, `landing.jpg`. Plays once per visit, then rests on the whole band plan. Off: `RF_LANDING_VIDEO=false` in `course-version.js`.
- `course-v3.css`, `course-v3.js`: the polished layer. It sits on top of `new` (html has both `v2` and `v3`). Font: `vendor/inter`.
- `course-v2.js`, `course-v2.css`: everything the new version adds (groups, paths, search, page parts, quick-check retries, phone charts).
- `trouble-call.html` + `trouble-cases.js` + `rf-sim.js`: trouble calls, checkpoints (`?set=ck-1`..`ck-4`) and skills test (`?set=skills`).
  After changing `trouble-call.html`, run `python3 tools/build_trouble_es.py`. Spanish case text is in `trouble-es.js`.
- Bump the `?v=` numbers in `training.html`, `training-es.html` and `course-v2.js` when these files change.
