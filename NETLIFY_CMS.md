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
   - **Security note:** To make you the only admin and to prevent random invites:
      - **Turn OFF** "Open registration" so people cannot sign up freely.
      - Use **Invite users** from the Identity panel to add moderators and explicitly assign them the `editor` role (or custom role you create) — do not give them the `admin` role.
      - As the site admin, you remain the only `admin` account and will be responsible for publishing changes.
   - Optionally, enable **Open registration** (or invite users manually).
3. Visit `/admin/` on your live site, sign up / log in using Netlify Identity, and you should be able to create/edit content.

Collections

Role & invite behavior (how this setup enforces your request)
- Make yourself the only `admin` in Netlify Identity and keep **Open registration** off. That prevents others from signing up or being promoted to admin without your explicit invitation.
- When you invite moderators, give them the `editor` role (or another non-`admin` role). Editors can create and edit content and save drafts but will not be able to publish if you keep publishing actions restricted to admins (see the UI restrictions below).
- Note: The UI restriction we added in `admin/index.html` hides publish/invite controls for non-admin users as a convenience. This is a client-side UI restriction (not a server-side permission enforcement). The authoritative control is Identity roles + your oversight when inviting users.

Local development & previewing
- Start the site locally with `npm start` and open `http://localhost:8080/admin/` to use the CMS admin UI and preview templates. The admin includes the site CSS so previews reflect the live layout.
- Because Netlify Identity / Git Gateway require the site to be deployed for full auth, the CMS admin will work in preview mode locally but may not be able to commit when running locally. For quicker local testing we include a development helper that mocks an `admin` user when the site runs on `localhost` so you can test publishing UI and previews (see `admin/index.html`).
- Remember to test the actual invite/publish flow on a deployed site after enabling Identity and Git Gateway on Netlify.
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
