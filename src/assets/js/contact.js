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

    form.addEventListener('submit', async function(e){
      e.preventDefault();
      submit.disabled = true;
      status.textContent = 'Sending...';

      const payload = {
        email: $('#email').value.trim(),
        subject: $('#subject').value.trim(),
        message: $('#message').value.trim()
      };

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
