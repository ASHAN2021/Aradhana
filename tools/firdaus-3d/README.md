# 3D invitation pictures

The models and renderer behind `portfolio-site/assets`. Not part of the website.

1. `npm install`
2. `npm run render -- firdaus` (or `poruwa`, `kovil`, `church`, `beach`; needs Chrome or Edge; about a minute). Pictures go to `out/`.
3. Check them, then copy them into `portfolio-site/assets`: firdaus → `firdaus`, poruwa → `ranmini`, kovil → `malar`, church → `seraphina`, beach → `muthu`.

Everything is in `models.js`. Colours: `mat` for gold, satin, wax and pearl; `roseGeo` and `leafGeo` for flowers and leaves; `TC` for each design's paper, ribbon and flowers; `poruwa` and `SCENES` for the main pictures; `build` for the other parts, including the wall and envelope paper.
