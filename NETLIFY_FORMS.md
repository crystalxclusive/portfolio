Netlify contact form setup

What I added
- A contact form on the homepage that collects: email, subject, message (`src/index.njk`).
- Client-side JS to POST JSON to a Netlify Function: `src/assets/js/contact.js`.
- A Netlify Function that sends email via SendGrid: `netlify/functions/send-email.js`.

Required Netlify settings (in Site → Settings → Build & deploy → Environment):
- SENDGRID_API_KEY (your SendGrid API key)
- RECIPIENT_EMAIL (your email address to receive messages)
- SENDER_EMAIL (a verified sender email address in SendGrid; if omitted, RECIPIENT_EMAIL will be used)

Spam protection included
- A honeypot field is included in the form (`hp`) — bots that fill it will be treated as spam and the submission will be dropped silently.
- A timestamp field (`ts`) is used to reject submissions that happen too fast (less than ~3 seconds), which is indicative of bots.
- Optional: Google reCAPTCHA support is available. To enable it:
	- Add `recaptcha_site_key` to `src/_data/site.json` (this will load the recaptcha script on the contact form).
	- Set `RECAPTCHA_SECRET` in Netlify environment variables so the function can verify tokens server-side.
	- The function treats low reCAPTCHA scores as spam and will silently accept (not forward) them.

Rate limiting
- A simple in-memory rate limiter is included in the function (per IP, best-effort) to mitigate repeated submissions. Note this is best-effort and not a replacement for a centralized rate-limiter or WAF.

Notes
- The function uses the SendGrid API to send the message. Ensure the sender email is verified in SendGrid to avoid rejections.
- Alternatively, if you prefer not to use SendGrid, the function can be adapted to use SMTP (nodemailer) or another email provider.
- When testing locally, you can run a local dev server and hit the function via Netlify Dev (`netlify dev`) which will provide environment variable support; or you can deploy and set env vars on Netlify to test live.

Security
- Do not commit your API keys into the repo. Store them in Netlify environment variables. On local machines, you can use a `.env` file with Netlify CLI/Dev or set env vars in your shell for testing.
