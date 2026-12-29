# tjoliveros25.github.io

My personal portfolio site: a short terminal boot intro that opens into a "mission briefing" page, plus a terminal you can reopen any time with the `>_` button or the <kbd>`</kbd> key.

**Live:** <https://tjoliveros25.github.io>

## Updating the site

All content lives in one file: **[`assets/js/content.js`](assets/js/content.js)**. Edit the lists there (experience, research, projects, certs, and so on), commit, and GitHub Pages republishes in about a minute. The page and every terminal command update automatically.

On GitHub you can edit it right in the browser: open the file, click the ✏️ pencil, make your change, and commit.

Common updates:

| To… | Edit in `content.js` |
|---|---|
| Add a project | Add an entry to `projects` (`code` and `demo` links are optional) |
| Mark a cert earned | Change its `state` from `"progress"` to `"done"` and update `when` |
| Link a LinkedIn post | Paste the post URL into that item's `post` field (experience, research, projects, leadership). A "LinkedIn post ↗" button appears; leave it `""` to hide it |
| Change the status box | Edit `status.label` and `status.currentOps` |
| Add a resume button | Put a public copy (no phone number) at `assets/resume.pdf` and set `links.resume` to `"assets/resume.pdf"` |

## How it works

- Plain HTML, CSS, and JavaScript. No framework, no build step, no trackers, no outside fonts.
- **Boot intro** plays only on a visitor's first visit (about 2.5 seconds). It's skippable with the button, a click, or any key, and is skipped automatically for reduced-motion users and direct links like `/#projects`. Add `?intro` to the URL to replay it.
- **Terminal**: `help`, `whoami`, `ls`, `projects`, `experience`, `research`, `skills`, `contact`, `cd <section>`, `clear`, `exit`. Supports ↑/↓ history and Tab completion.
- Accessible: skip link, keyboard navigation, focus handling in the terminal dialog, and reduced-motion support.
- Email is assembled on click so simple scrapers can't harvest it.

## Publishing

1. Create a **public** repo named exactly `tjoliveros25.github.io`.
2. Push these files to its `main` branch.
3. In the repo, go to **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and save.

## Keep it public-safe

- No phone number or home address.
- Research descriptions stay at resume level. Check with the lab PI before adding detail about sponsored work.
- No government logos or seals.
