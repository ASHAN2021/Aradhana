# 3D invitation pictures

The models and renderer for the nine earlier 3D designs. The website no longer uses those designs, but its sample photos and flowers in `portfolio-site/assets` were cropped from these pictures.

1. `npm install`
2. `npm run render -- firdaus` (or `poruwa`, `kovil`, `church`, `beach`, `sithumina`, `swarna`, `kirula`, `esala`; needs Chrome or Edge; about a minute). Pictures go to `out/`.
3. Check them, then crop or copy what you need into `portfolio-site/assets`.

Everything is in `models.js`. Colours: `mat` for gold, satin, wax and pearl; `roseGeo` and `leafGeo` for flowers and leaves; `TC` for each design's paper, ribbon and flowers; `poruwa` and `SCENES` for the main pictures; `person` and `elephant` for the figures; `PAGES` for the art on the inside pages; `build` for the other parts, including the envelope paper.
