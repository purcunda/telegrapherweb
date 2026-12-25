# Telegrapher home

Static site for https://home.telegrapher.com. No build step and no dependencies.

- `index.html`: page content
- `styles.css`: layout and the four cabinet color themes
- `app.js`: speaker data (`MODELS`), room suggestions (`ROOMS`) and interactions
- `assets/`: photos, logos and the Inter Tight font (SIL Open Font License)
- `vercel.json`: hosting settings and security headers

Preview locally with `python3 -m http.server` and open http://localhost:8000.

Before the site should appear in search engines, remove the `robots` line in `index.html`.
