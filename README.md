# Telegrapher home

Static site for https://home.telegrapher.com. No build step and no dependencies.

- `index.html`: home page
- `news.html`, `warranty.html`, `privacy.html`: pages linked in the footer, served at `/news`, `/warranty` and `/privacy`. To add a story, copy an `<article>` in `news.html` and put its photo in `assets/news/`
- `styles.css`: layout and the four cabinet color themes
- `app.js`: speaker data (`MODELS`), room suggestions (`ROOMS`) and interactions
- `viewer.js`: live 3D speaker (WebGL, no library), shaped by the `v` details in `MODELS`
- `api/session.js`: emails listening-session requests through Resend
- `assets/`: photos, logos and the Inter Tight font (SIL Open Font License)
- `vercel.json`: hosting settings and security headers

Preview locally with `python3 -m http.server` and open http://localhost:8000.

## Listening-session form

The form starts sending email once these are set in Vercel (Settings > Environment Variables) and the project is redeployed:

- `RESEND_API_KEY`: key from https://resend.com
- `SESSION_TO`: address that receives the requests
- `SESSION_FROM` (optional): sender on a domain verified in Resend

Until then nothing is sent, and visitors who submit the form see a short notice.

Before the site should appear in search engines, remove the `robots` line in every `.html` file.
