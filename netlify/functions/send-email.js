const sgMail = require('@sendgrid/mail');

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { email, subject, message } = data;

    if (!email || !subject || !message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing fields' }) };
    }

    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL; // where messages are sent
    const SENDER_EMAIL = process.env.SENDER_EMAIL || RECIPIENT_EMAIL; // verified sender

    if (!SENDGRID_API_KEY || !RECIPIENT_EMAIL || !SENDER_EMAIL) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Email not configured on server' }) };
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
