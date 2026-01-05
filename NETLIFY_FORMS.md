Netlify contact form setup

What I added
- A contact form on the homepage that collects: email, subject, message (`src/index.njk`).
- Client-side JS to POST JSON to a Netlify Function: `src/assets/js/contact.js`.
- A Netlify Function that sends email via SendGrid: `netlify/functions/send-email.js`.

Required Netlify settings (in Site → Settings → Build & deploy → Environment):
- SENDGRID_API_KEY (your SendGrid API key)
- RECIPIENT_EMAIL (your email address to receive messages)
- SENDER_EMAIL (a verified sender email address in SendGrid; if omitted, RECIPIENT_EMAIL will be used)

Notes
- The function uses the SendGrid API to send the message. Ensure the sender email is verified in SendGrid to avoid rejections.
- Alternatively, if you prefer not to use SendGrid, the function can be adapted to use SMTP (nodemailer) or another email provider.
- When testing locally, you can run a local dev server and hit the function via Netlify Dev (`netlify dev`) which will provide environment variable support; or you can deploy and set env vars on Netlify to test live.

Security
- Do not commit your API keys into the repo. Store them in Netlify environment variables. On local machines, you can use a `.env` file with Netlify CLI/Dev or set env vars in your shell for testing.
