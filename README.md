# gabyvari.com (review version, turquoise)

The Gaby Vari personal brand site, turquoise and yellow version B. One static page with no build step.

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, styles, English text, and the script that switches pages (`#home`, `#story`, `#book`, `#speaking`) and languages |
| `hu.json` | Hungarian texts, loaded when a visitor presses HU |
| `*.webp` | Photos, colour bands, plates and the book cover |
| `netlify.toml` | Netlify settings: publish this folder as it is, and tell search engines not to index it |
| `robots.txt` | Keeps search engines out while this is a review copy |

## How to change something

1. Open the repository in GitHub Desktop and edit the file (for example `index.html`) in any editor.
2. In GitHub Desktop, write a short summary, press **Commit to main**, then **Push origin**.
3. Netlify publishes the new version on its own within about a minute.

To look at a change before pushing, open `index.html` in a browser. Hungarian does not load from a local file, only from the Netlify link.

## Before going live on gabyvari.com

Remove the `robots` meta line in `index.html`, the `[[headers]]` block in `netlify.toml`, and `robots.txt`.
