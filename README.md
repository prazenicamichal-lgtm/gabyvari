# gabyvari.com (review version, turquoise)

The Gaby Vari personal brand site, turquoise and yellow version B. One static page with no build step.

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, styles, English text, and the script that switches pages (`#home`, `#story`, `#book`, `#speaking`) and languages |
| `hu.json` | Hungarian texts, loaded when a visitor presses HU |
| `munkafuzet.html` | Hungarian landing page for the workbook campaign, at `/munkafuzet` |
| `koszonom.html` | Thank-you page with the workbook download |
| `adatkezeles.html`, `privacy.html` | Privacy notice in Hungarian and English. Keep both in step, and update them when a form, a mail service or a tracking tool changes |
| `landing.css`, `landing.js`, `fonts/` | Styles, behaviour and typefaces of those three pages |
| `csodateremto-munkafuzet.pdf` | The workbook. The campaign emails link to it, so keep the name |
| `email/` | Pictures of the eight campaign emails. Sent emails load them from here, so never rename or delete them |
| `netlify/functions/subscribe.mjs` | Takes the sign-up form and adds the person to Brevo |
| `*.webp` | Photos, colour bands, plates and the book cover |
| `netlify.toml` | Netlify settings: publish this folder as it is, and tell search engines not to index it |
| `robots.txt` | Keeps search engines out while this is a review copy |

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

## Before going live on gabyvari.com

Remove the `robots` meta line in `index.html`, the `[[headers]]` block in `netlify.toml`, and `robots.txt`.
