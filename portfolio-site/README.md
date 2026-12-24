# Wedding invitation marketing site

Plain HTML, CSS and JavaScript. No build step and no server.

1. Open `config.js`. Set your business name, WhatsApp number, prices and links, then set `draft: false`.
2. Open `index.html` in a browser to check it.
3. Upload this folder to Vercel, Netlify or any web host. On Vercel: Add New > Project, or run `npx vercel` in this folder.

- `designs.js` (two designs, Torana and Pustaka): colours, fonts, sample details and the colours for functions. Copy this, `invite.js`, `invite.css` and `assets/` into your invitation system so customers get what they chose.
- `invite.js`, `invite.css`: the invitation itself: doors or book, tassel, calendar file, function cards, photo story, map, replies and music.
- `assets/`: for each design, five sample photos (p1 to p5, p1 sits behind the names) its flowers, and the rendered 3D pieces (doors, medallion, garland, lamp, book, desk, tassel, rod, arch in three parts, card and photo frames, walls). They are made by `tools/firdaus-3d`. Couples' own photos replace the samples.
- `lang.js`: Sinhala and Tamil text. English lives in `index.html`.
- `preview.html`, `preview.js`, `preview.css`: the sample invitation, which opens in its own tab. A link can carry a design, a language and names: `preview.html#d=pustaka&l=si&a=Zayan&b=Amina`.

The guest dashboard is a demonstration with sample names, kept only in the visitor's browser. Orders arrive as WhatsApp messages.
