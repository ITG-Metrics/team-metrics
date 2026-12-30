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

## Scorecard look
One look since Dec 22, 2026; the older one and its switch are gone (in git before the commit "One look"). Files: `scorecard-polish.css` (on top
of the CSS inside the pages), `scorecard-controls.js` (team, language, dark mode, Field tools) and `ribbon.js` (moving lines behind the title).
On phones the tabs are a bottom bar with a More sheet (`phoneBar` in `scorecard-controls.js`, "phone bar" in the CSS); a new tab must be added to its lists. Not shown inside Homerun.
Bump their `?v=` in `index.html` and `jim.html` after a change.
`scorecard-version.js` stays only for scorecard copies saved inside Homerun before that date (see the note in it).

## Inbox (automatic updates, Nov 17, 2026)
Drop the Tampermonkey CSVs in `inbox/` on github.com and `.github/workflows/inbox.yml` runs `tools/ingest.py`:
BP-Ontrac pull → both team pages + market leaders + `data/market.json`; Medallia surveys → Feedback; QC progress → Monthly QCs.
Each file is checked first; a bad file changes nothing and the reason goes to `inbox/LAST_RUN.md`.
Repeats (account numbers) and roster files are refused.

`data/market.json` here is the Tech Metrics page's data (market-metrics fetches `/team-metrics/data/market.json`
and falls back to its own copy). A roster refresh must write this file too.

## Training course
One look since Dec 22, 2026; the older looks, the phone trial and `?version=` / `?look=` / `?phone=` are gone (in git before the commit "One look").
- `course.css` and `course.js`: everything on top of the lessons in `training.html` / `training-es.html` (groups, paths, search, page parts, controls, pictures, landing video). `ribbon.js`: moving lines behind the title.
- CSS inside the pages stays on one small scale (8 px corners, weight 600, 13/15 px type). After adding or generating CSS there, run `python3 tools/bakecss.py`.
- Search answers: `ANS` in `course.js`, English and Spanish side by side. They repeat the cheat sheet (6.1), so change both together.
- Lessons in parts (`PARTS` in `course.js`): Next/Previous, the side arrows and the phone's bottom bar go through every part before leaving the lesson.
- Desktop course pictures are links (`pics()`): they open the earliest lesson in that course that isn't done, or the first one when all are done.
- Language, dark mode and field tools controls: `ctl()`. They press the original controls, which are hidden.
- Landing video: `training-vid/landing.mp4`, `landing-phone.mp4`, `landing.jpg`. Plays once per visit, then rests on the whole band plan.
- `trouble-call.html` + `trouble-cases.js` + `rf-sim.js`: trouble calls, checkpoints (`?set=ck-1`..`ck-4`) and skills test (`?set=skills`).
  After changing `trouble-call.html`, run `python3 tools/build_trouble_es.py`. Spanish case text is in `trouble-es.js`.
- Bump the `?v=` numbers in `training.html` and `training-es.html` when these files change.

## Month replay (hidden page)
`month-replay.html`: Dillon's team's December fiscal month as an animation. Three quick clicks on the crest of his scorecard open it (`scorecard-controls.js`); three on the words still open the signal check. Built from warrior-site `tools/replay/` (`mkdata.py`, then `build2.py site`); don't edit it by hand. It does not update by itself.
