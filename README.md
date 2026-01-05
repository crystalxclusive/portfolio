# Abdulsamad Portfolio (Eleventy + Netlify CMS)

Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run locally:

   ```bash
   npm run dev
   ```

3. Deploy to Netlify:
   - Connect the repo in Netlify.
   - Enable **Identity** (Netlify Identity) and then **Git Gateway** in Netlify settings.
   - Set the registration preferences to "Invite only" or "Open" depending on your preference.
   - Add `your-custom-domain.com` (your real custom domain) under Domain settings on Netlify.
    - Connect the repo in Netlify and add your custom domain `abdulsamadadebayo.com` under Domain settings.
    - Enable **Identity** (Netlify Identity) and then **Git Gateway** in Netlify settings.
    - Set the registration preferences to "Invite only" or "Open" depending on your preference.

4. Admin (Netlify CMS):
   - Visit `https://<your-site>/admin` after the site is deployed.
   - For Git Gateway, make sure Identity is enabled and you invite users.

Notes:
- The contact link uses a `mailto:` pointing to `Abdulsamad@abdulsamadadebayo.com`.
- Testimonials are in `src/index.njk`; edit the slide text there or create a data file and loop through it instead.

Next steps I can take for you:
- Add a `/cybersecurity/` and `/health-safety/` page with content templates.
- Replace Tailwind CDN with a build step (PostCSS) for production.
- Add SEO meta templates and OpenGraph tags.
