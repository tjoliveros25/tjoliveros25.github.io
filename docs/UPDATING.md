# Updating the site

Every word on the site comes from one file: [`assets/js/content.js`](../assets/js/content.js). Edit it, commit, and GitHub Pages republishes in about a minute. The page and every terminal command update automatically.

On GitHub you can edit it in the browser: open the file, click the pencil, make the change, and commit.

## Common updates

| To… | Edit in `content.js` |
|---|---|
| Add a project | Add an entry to `projects`. `code`, `demo`, `award` and `post` are optional. |
| Add a competition | Add an entry to `competitions`. `result` is the big scoreboard number and `resultNote` the small line under it. `link` + `linkLabel` add a button, such as a verify page. |
| Add a VICEROY chapter | Add a line to `viceroy.chapters` with `when`, `name` and `result`. A result with a number in it (like "10th place") shows in green. `milestone: true` marks a non-competition entry, which isn't counted. |
| Mark a cert earned | Change its `state` from `"progress"` to `"done"`, update `when`, and add `credly: true` once the badge is in your Credly wallet. |
| Link a LinkedIn post | Paste the post URL into that item's `post` field. A "LinkedIn post" button appears; leave it `""` to hide it. |
| Change the status box | Edit `status.label` and `status.currentOps`. |
| Add a resume button | Put a public copy (no phone number) at `assets/resume.pdf` and set `links.resume` to `"assets/resume.pdf"`. |

## How it works

- **Boot intro** plays only on a visitor's first visit (about 2.5 seconds). It can be skipped with the button, a click or any key. Reduced-motion users and direct links like `/#projects` skip it automatically. Add `?intro` to the URL to replay it.
- **Terminal:** `help`, `whoami`, `ls`, `projects`, `competitions` (or `ctf`), `experience`, `research`, `leadership`, `skills`, `contact`, `cd <section>`, `clear`, `exit`. It supports ↑/↓ history and Tab completion. Red closes it, yellow minimizes it next to the `>_` button, green maximizes it.
- **Email** is assembled on click so simple scrapers can't harvest it.
- **Link previews** use `assets/img/social-card.png` (1200 × 630) when the site is shared on LinkedIn or elsewhere.
- **`404.html`** is shown by GitHub Pages for any address on the site that doesn't exist.

## Publishing

1. The repo must be public and named exactly `tjoliveros25.github.io`.
2. Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save.

## Keep it public-safe

- No phone number or home address.
- Research stays at resume level. Check with the lab PI before adding detail about sponsored work.
- No government logos or seals, and no write-ups of active competitions.
