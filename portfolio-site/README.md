# Wedding invitation marketing site

Plain HTML, CSS and JavaScript. No build step and no server.

1. Open `config.js`. Set your business name, WhatsApp number, prices and links, then set `draft: false`.
2. Open `index.html` in a browser to check it.
3. Upload this folder to Vercel, Netlify or any web host. On Vercel: Add New > Project, or run `npx vercel` in this folder.

- `designs.js` (nine 3D designs): colours, fonts and where the names sit. Copy this and `assets/` into your invitation system so customers get what they chose.
- `assets/`: one folder of 3D pictures for each design (frame, envelope flaps, ribbon, seal).
- `lang.js`: Sinhala and Tamil text. English lives in `index.html`.
- `invite.js`: draws the invitation. `app.js`: the main page. `state.js`: saved details, shared by both pages.
- `film.js`, `film.css`: the opened invitation, one full-screen page after another. Text sizes follow the screen by themselves.
- `preview.html`, `preview.js`, `preview.css`: the sample invitation, which opens in its own tab. A link can carry a design, a language and names: `preview.html#d=kirula&l=si&a=Dilini&b=Isuru`.

The guest dashboard is a demonstration with sample names, kept only in the visitor's browser. Orders arrive as WhatsApp messages.
