# 3D invitation pictures

The models and renderer for the 3D pictures in `portfolio-site/assets`: the two designs on the website, `torana` and `pustaka`, and the nine earlier designs, which the sample photos were cropped from.

1. `npm install`
2. `npm run render -- torana` or `-- pustaka` (earlier designs: `firdaus`, `poruwa`, `kovil`, `church`, `beach`, `sithumina`, `swarna`, `kirula`, `esala`; needs Chrome or Edge; about a minute). Pictures go to `out/`.
3. Check them, then copy them into `portfolio-site/assets/torana` or `portfolio-site/assets/pustaka`. The names already match. `p1` to `p5` there are sample photos and are not made here.

Everything is in `models.js`. Colours: `mat` for gold, satin, wax and pearl; `roseGeo` and `leafGeo` for flowers and leaves; `TC` for each design's paper, ribbon and flowers; `poruwa` and `SCENES` for the main pictures; `person` and `elephant` for the figures; `PAGES` for the art on the inside pages; `build` for the other parts, including the envelope paper. The doors, book, tassel, arch and frames are under "the two interactive invitations".
