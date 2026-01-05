Netlify CMS setup and notes

Overview
- Netlify CMS is configured to use the `git-gateway` backend (Netlify Identity + Git Gateway) and an editorial workflow (draft/publish).
- Admin UI entry point: `/admin/` (served by `admin/index.html`).
- Media files are stored in `src/assets/uploads` and served from `/assets/uploads`.

How to enable on Netlify
1. Deploy this site to Netlify (it already includes `netlify.toml` config).
2. In Netlify dashboard for the site:
   - Go to **Identity** → Enable Identity.
   - Under **Identity** settings, enable **Git Gateway** (this allows `git-gateway` backend to commit to the GitHub repo on your behalf).
   - Optionally, enable **Open registration** (or invite users manually).
3. Visit `/admin/` on your live site, sign up / log in using Netlify Identity, and you should be able to create/edit content.

Collections
- **Blog (posts)**: Markdown posts stored in `src/posts`. Fields: title, date, author, summary, tags, featured image, body.
- **Pages**: File-based collection for `Home` (`src/index.njk`), `Cybersecurity` (`src/cybersecurity/index.njk`), and `Health & Safety` (`src/health-safety/index.njk`). Each file exposes `title` and `body` fields.

Notes & caveats
- Pages are Nunjucks templates (`.njk`) with frontmatter; the CMS edits the frontmatter and the body (as markdown). If you use HTML-specific fragments in the body, Netlify CMS will store them as-is — keep an eye on formatting.
- The admin includes a small preview script (`admin/preview-templates.js`) registering simple previews for posts and pages. Previews are minimal and intended for quick feedback; extend them if you want richer previews.
- Because this repo uses `git-gateway`, you must enable Netlify Identity + Git Gateway in the Netlify dashboard for commits to work through the CMS.

Security
- Netlify Identity manages users/roles and access; review Identity settings to control who can publish.

If you want, I can:
- Add a dedicated `authors` collection or an `authors` data file to normalize author metadata.
- Make previews more accurate by bundling a small preview build or using Netlify's preview mode.
- Wire up manual invite scripts or add an `admin/README.md` with screenshots and usage tips.
