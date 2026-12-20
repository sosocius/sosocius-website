# SOSOCIUS website

Static site, no build step. Upload the whole folder to any host (Netlify, Vercel, Hostinger, cPanel, GitHub Pages) and point sosocius.com at it.

## Structure
- `index.html` — all sections: typewriter hero, kinetic word band, about, brand logo strip, stats, services, contact, footer CTA
- `assets/css/style.css` — design system; brand colours live in `:root` (`--or` is the logo indigo #6366F1)
- `assets/js/main.js` — interactions in plain JavaScript, no libraries (typewriter, word band, slider, counters, reveals, form)
- `assets/fonts/` — Poppins, self-hosted
- `assets/img/` — SOSOCIUS logo (`logo.png`, `logo-mark.png`), white brand logos (`brand-*.png`), favicon

## Common edits
- **Add a brand:** drop a white transparent PNG in `assets/img/` as `brand-name.png` and copy an `<article class="slide">` in `#work`.
- **Stats:** edit the four `.stat` blocks; `data-count` is the number it counts up to.
- **Hero text:** change `data-text` and both spans on the `<h1 class="type">`.
- **Word band:** edit the `words` list at the top of the word-band block in `main.js`.
- **Contact form:** hands the brief to WhatsApp or the visitor's email app, so no backend is needed. To store submissions instead, point the form at Formspree or Netlify Forms.
- **Calendly / WhatsApp / Instagram** links are plain `href`s; search and replace to update.

Motion switches off for visitors with "reduce motion" enabled, and the page stays fully readable if JavaScript fails to load.
