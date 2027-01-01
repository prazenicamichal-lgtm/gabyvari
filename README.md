# gabyvari.com

The Gaby Vari personal brand site, turquoise and yellow version B. One static page with no build step.

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, styles, English text, and the script that switches pages (`#home`, `#story`, `#book`, `#speaking`) and languages |
| `hu.json` | Hungarian texts, loaded at `/hu` or when a visitor presses HU. Each place in `index.html` with its own text needs its own key |
| `munkafuzet.html` | Hungarian landing page for the workbook campaign, at `/munkafuzet`. The texts are Gabriella's, word for word |
| `koszonom.html` | Page after the sign-up form: asks people to confirm by email. It has no download: the workbook link is in the day 1 email |
| `megerositve.html` | Page that opens after the click in the confirmation email. Brevo links to it, so keep the name |
| `adatkezeles.html`, `privacy.html` | Privacy notice in Hungarian and English. Keep both in step, and update them when a form, a mail service or a tracking tool changes |
| `landing.css`, `landing.js`, `fonts/` | Styles, behaviour and typefaces of those pages |
| `csodateremto-munkafuzet.pdf` | The workbook. The campaign emails link to it, so keep the name |
| `email/` | Pictures of the eight campaign emails. Sent emails load them from here, so never rename or delete them |
| `netlify/functions/subscribe.mjs` | Takes the workbook form and the book list form and adds the person to Brevo. Messages from the contact form go to Netlify Forms |
| `*.webp` | Photos, colour bands, plates and the book cover |
| `netlify.toml` | Netlify settings: publish this folder as it is, serve the home page at `/hu` too, send the security headers, and keep the thank-you page and the workbook out of search engines |
| `robots.txt` | Lets search engines in |

## How to change something

1. Open the repository in GitHub Desktop and edit the file (for example `index.html`) in any editor.
2. In GitHub Desktop, write a short summary, press **Commit to main**, then **Push origin**.
3. Netlify publishes the new version on its own within about a minute.

To look at a change before pushing, open `index.html` in a browser. Hungarian does not load from a local file, only from the Netlify link.

## Connecting the sign-up form to Brevo

In Netlify, open Project configuration > Environment variables and add the three values below, then redeploy (Deploys > Trigger deploy). Never write them into a file here: this repository is public.

| Variable | Value |
|---|---|
| `BREVO_API_KEY` | An API key made in Brevo |
| `BREVO_LIST_ID` | Number of the Brevo list that starts the eight-day series |
| `BREVO_NEWS_LIST_ID` | Number of the Brevo list for people who also ticked the newsletter box |

Until they are set, the form says that signing up did not work and stores nothing.
