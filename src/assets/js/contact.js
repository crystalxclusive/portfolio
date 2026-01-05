(function(){
  async function postData(url = '', data = {}) {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return resp.json();
  }

  function $(sel){ return document.querySelector(sel); }

  document.addEventListener('DOMContentLoaded', function(){
    const form = $('#contact-form');
    if (!form) return;
    const status = $('#contact-status');
    const submit = $('#contact-submit');
    const hp = $('#hp');
    const ts = $('#ts');
    const recaptchaKeyEl = document.getElementById('recaptcha-site-key');

    // Update timestamp on load
    if (ts) ts.value = Math.floor(Date.now() / 1000);

    form.addEventListener('submit', async function(e){
      e.preventDefault();
      submit.disabled = true;
      status.textContent = 'Sending...';

      // Honeypot check: if filled, silently succeed (prevent spammer feedback)
      if (hp && hp.value && hp.value.trim() !== '') {
        status.textContent = 'Message sent — thanks!';
        submit.disabled = false;
        form.reset();
        return;
      }

      const payload = {
        email: $('#email').value.trim(),
        subject: $('#subject').value.trim(),
        message: $('#message').value.trim(),
        ts: ts ? ts.value : undefined
      };

      // If reCAPTCHA is configured, obtain a token and include it
      if (recaptchaKeyEl && window.grecaptcha) {
        try {
          const key = recaptchaKeyEl.value;
          await grecaptcha.ready();
          const token = await grecaptcha.execute(key, { action: 'contact' });
          payload.recaptcha_token = token;
        } catch (e) {
          // ignore and proceed without token
        }
      }

      if (!payload.email || !payload.subject || !payload.message) {
        status.textContent = 'Please fill in all fields.';
        submit.disabled = false;
        return;
      }

      try {
        const res = await postData('/.netlify/functions/send-email', payload);
        if (res && res.ok) {
          status.textContent = 'Message sent — thanks!';
          form.reset();
        } else {
          status.textContent = (res && res.error) ? ('Error: ' + res.error) : 'Something went wrong.';
        }
      } catch (err) {
        status.textContent = 'Error sending message.';
      }

      submit.disabled = false;
    });
  });
})();
