# 3D signal ride (course 1.5)
`src.js` = scene and film keys, `ui.js` = captions (EN/ES), player and controls, `card.py` = the card placed in training.html and training-es.html (before `.qladv`).
Build: in a scratch folder with these files, `npm i three@0.180.0 esbuild`, then `bash go.sh` (paths inside assume /home/claude/s3d). It writes `signal3d.js` to the repo root.
Bump `signal3d.js?v=` in card.py after a change. Test hooks: `__s3.at(seconds)`, `__s3.free(view, MHz, noise, locked)`.
Numbers: velocity factor 0.85, so one wavelength = 10,030 / MHz inches; symbol rate 5.360537 Msym/s = about 156 ft of cable per symbol.
