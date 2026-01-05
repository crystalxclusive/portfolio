const sgMail = require('@sendgrid/mail');

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { email, subject, message, hp, ts, recaptcha_token } = data;

    // Basic validation
    if (!email || !subject || !message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing fields' }) };
    }

    // Honeypot - if filled, silently accept (pretend success)
    if (hp && hp.trim() !== '') {
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }

    // Timestamp check (prevent very quick submissions)
    try {
      const now = Math.floor(Date.now() / 1000);
      if (ts) {
        const submitted = parseInt(ts, 10);
        if (!isNaN(submitted) && now - submitted < 3) {
          return { statusCode: 200, body: JSON.stringify({ ok: true }) };
        }
      }
    } catch (e) {}

    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL; // where messages are sent
    const SENDER_EMAIL = process.env.SENDER_EMAIL || RECIPIENT_EMAIL; // verified sender

    if (!SENDGRID_API_KEY || !RECIPIENT_EMAIL || !SENDER_EMAIL) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Email not configured on server' }) };
    }

    // Optional: verify reCAPTCHA token if secret is provided
    const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET;
    if (RECAPTCHA_SECRET && recaptcha_token) {
      try {
        const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `secret=${encodeURIComponent(RECAPTCHA_SECRET)}&response=${encodeURIComponent(recaptcha_token)}`
        });
        const json = await verifyRes.json();
        if (!json.success || (json.score !== undefined && json.score < 0.3)) {
          // treat as spam - respond with success to avoid feedback
          return { statusCode: 200, body: JSON.stringify({ ok: true }) };
        }
      } catch (e) {
        console.warn('reCAPTCHA verify failed', e);
      }
    }

    // Basic in-memory rate limiting per IP (best-effort)
    const ip = (event.headers && (event.headers['x-nf-client-connection-ip'] || event.headers['x-forwarded-for'])) || 'unknown';
    global._submissions = global._submissions || {};
    const nowTs = Date.now();
    const windowMs = 60 * 60 * 1000; // 1 hour
    const limit = 10; // max submissions per window
    const rec = global._submissions[ip] || { count: 0, ts: nowTs };
    if (nowTs - rec.ts > windowMs) {
      rec.count = 0; rec.ts = nowTs;
    }
    rec.count += 1;
    global._submissions[ip] = rec;
    if (rec.count > limit) {
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }

    sgMail.setApiKey(SENDGRID_API_KEY);

    const msg = {
      to: RECIPIENT_EMAIL,
      from: SENDER_EMAIL,
      subject: `[Portfolio Contact] ${subject}`,
      text: `From: ${email}\n\n${message}`,
      html: `<p><strong>From:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`
    };

    await sgMail.send(msg);

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error('send-email error', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to send email' }) };
  }
};
