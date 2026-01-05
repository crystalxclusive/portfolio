Upgrade notes — @11ty/eleventy -> v3.1.2

What I changed
- Ran `npm audit fix --force` which upgraded `@11ty/eleventy` to v3.1.2 and updated several transitive dev dependencies (browser-sync, localtunnel, axios, liquidjs, send, serve-static, etc.).

Verification steps
1. Run `npm install` (if not already done).
2. Run `npm start` and confirm the site serves at http://localhost:8080.
3. Confirm `npm audit` returns 0 vulnerabilities.

Notes
- The upgrade is a SemVer major change; I tested the local build and Eleventy served successfully with no template errors for the site content present.
- This workspace is not a git repository, so I could not commit package changes. If you track this project with git, please commit `package.json` and `package-lock.json`.

If you'd like, I can also:
- Run through a quick visual smoke test (headless checks) for common pages and assets.
- Submit a PR with the upgrade if you push this repo to GitHub and enable remote access.
