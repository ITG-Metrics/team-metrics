# 3D scenes in the course
Three scenes share one built file, `signal3d.js` (repo root). Each loads only when a tech scrolls near it.
- `ride.js` + `ride-ui.js`: 1.5 Ride the signal in 3D (`#s3d`)
- `bounce.js` + `bounce-ui.js`: 4.1 Standing waves in 3D (`#s3b`)
- `noise.js` + `noise-ui.js`: 3.5 Where the noise goes, in 3D (`#s3n`)
- `kit.js`: cable, corkscrew tubes, arrows, dots, labels, camera. `player.js`: play, chapters, captions (EN/ES text is in the *-ui files), try-it mode.
- `card.py`: the cards, styles and loader placed in training.html and training-es.html. Bump `VER` after any change.
Build: put these files in a scratch folder, `npm i three@0.180.0 esbuild`, then `bash go.sh` (paths assume /home/claude/s3d).
Test hooks: `document.getElementById('s3b').s3.at(seconds)` and `.s3.free(view, {ds:50, fb:100, kk:true})`; for s3d `{fq, nz, sy}`; for s3n `{hs, lk, is, uh}`.
Numbers: RG6 velocity factor 0.85. Wavelength = 10,030 / MHz inches. One downstream symbol = about 156 ft. Ripple spacing in MHz = 418 / feet (same as 7.2).
