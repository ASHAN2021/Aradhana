# 3D invitation pictures

The models and renderer behind `portfolio-site/assets`. Not part of the website.

1. `npm install`
2. `npm run render -- firdaus` (or `poruwa`, `kovil`, `church`, `beach`, `sithumina`, `swarna`, `kirula`, `esala`; needs Chrome or Edge; about a minute). Pictures go to `out/`.
3. Check them, then copy them into `portfolio-site/assets`: firdaus → `firdaus`, poruwa → `ranmini`, kovil → `malar`, church → `seraphina`, beach → `muthu`. The other four keep their names.

Everything is in `models.js`. Colours: `mat` for gold, satin, wax and pearl; `roseGeo` and `leafGeo` for flowers and leaves; `TC` for each design's paper, ribbon and flowers; `poruwa` and `SCENES` for the main pictures; `person` and `elephant` for the figures; `PAGES` for the art on the inside pages; `build` for the other parts, including the envelope paper.
