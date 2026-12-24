# Wedding invitation marketing site

Plain HTML, CSS and JavaScript. No build step and no server.

1. Open `config.js`. Set your business name, WhatsApp number, prices and links, then set `draft: false`.
2. Open `index.html` in a browser to check it.
3. Upload this folder to Vercel, Netlify or any web host. On Vercel: Add New > Project, or run `npx vercel` in this folder.

- `designs.js` (8 designs) and `designs-couples.js` (6 designs with illustrated couples) and `designs-royal.js` (Ranmini and Firdaus, in 3D): colours, fonts and scenes. Copy these into your invitation system so customers get what they chose.
- `assets/ranmini/` and `assets/firdaus/`: 3D pictures (frame, envelope flaps, ribbon, seal). Copy these with the designs.
- `lang.js`: Sinhala and Tamil text. English lives in `index.html`.
- `invite.js`: the sample invitation. `app.js`: gallery, order steps, dashboard demo and tools.

The guest dashboard is a demonstration with sample names, kept only in the visitor's browser. Orders arrive as WhatsApp messages.
