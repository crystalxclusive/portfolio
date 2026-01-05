(function () {
  // Ensure CMS is available
  if (!window.CMS) return;
  const register = window.CMS.registerPreviewTemplate;

  // Helper that wraps content in site header + main + footer to better match the live site
  function withLayout(inner) {
    var header = React.createElement('header', { className: 'max-w-4xl mx-auto p-6' },
      React.createElement('h1', { className: 'text-3xl font-display cms-site-title' }, 'Portfolio'),
      React.createElement('nav', { className: 'mt-4' },
        React.createElement('a', { className: 'mr-4 hover:underline', href: '/' }, 'Home'),
        React.createElement('a', { className: 'mr-4 hover:underline', href: '/blog/' }, 'Blog'),
        React.createElement('a', { className: 'mr-4 hover:underline', href: '/cybersecurity/' }, 'Cybersecurity'),
        React.createElement('a', { className: 'mr-4 hover:underline', href: '/health-safety/' }, 'Health & Safety')
      )
    );

    var footer = React.createElement('footer', { className: 'max-w-4xl mx-auto p-6 text-sm text-gray-400' },
      React.createElement('span', null, '\u00A9 '),
      React.createElement('span', { className: 'cms-site-year' }, new Date().getFullYear()),
      ' ', React.createElement('span', { className: 'cms-site-title' }, 'Portfolio'),
      ' — ', React.createElement('a', { href: 'mailto:Abdulsamad@abdulsamadadebayo.com', className: 'hover:underline cms-site-email' }, 'Abdulsamad@abdulsamadadebayo.com')
    );

    return React.createElement('div', null, header, React.createElement('main', { className: 'max-w-4xl mx-auto p-6' }, inner), footer);
  }

  // Post preview
  try {
    register('posts', function ({ entry, widgetFor }) {
      const title = entry.getIn(['data', 'title']) || '';
      const date = entry.getIn(['data', 'date']) || '';
      const summary = entry.getIn(['data', 'summary']) || '';
      const tags = entry.getIn(['data', 'tags']) || [];
      const thumb = entry.getIn(['data', 'thumb']) || '';

      var content = React.createElement('article', { className: 'max-w-4xl mx-auto p-6' },
        thumb ? React.createElement('img', { src: thumb, className: 'mb-4 rounded' }) : null,
        React.createElement('h1', { className: 'text-3xl font-display mb-2' }, title),
        React.createElement('div', { className: 'text-sm text-gray-400 mb-4' }, date ? new Date(date).toLocaleDateString() : ''),
        summary ? React.createElement('p', { className: 'mb-4 text-gray-200' }, summary) : null,
        tags && tags.length ? React.createElement('div', { className: 'mb-4' }, tags.map(function (t) { return React.createElement('span', { key: t, className: 'inline-block mr-2 text-sm text-brand-400' }, '#' + t); })) : null,
        React.createElement('div', { className: 'prose' }, widgetFor('body'))
      );

      return withLayout(content);
    });
  } catch (e) {
    console.warn('Could not register posts preview:', e);
  }

  // Page previews for file-based pages
  ['home', 'cybersecurity', 'health_safety'].forEach(function (name) {
    try {
      register(name, function ({ entry, widgetFor }) {
        const title = entry.getIn(['data', 'title']) || '';
        var content = React.createElement('div', null,
          React.createElement('h1', { className: 'text-3xl font-display mb-6' }, title),
          widgetFor('body')
        );
        return withLayout(content);
      });
    } catch (e) {
      console.warn('Could not register page preview for', name, e);
    }
  });

  // Try to fetch site metadata (title, email) from a data file to populate header/footer dynamically for previews
  (function populateSiteMeta() {
    try {
      fetch('/src/_data/site.json').then(function (res) {
        if (!res.ok) return;
        return res.json();
      }).then(function (data) {
        if (!data) return;
        var els = document.querySelectorAll('.cms-site-title');
        els.forEach(function (el) { el.textContent = data.title || el.textContent; });
        var emails = document.querySelectorAll('.cms-site-email');
        emails.forEach(function (el) { el.textContent = data.email || el.textContent; el.href = 'mailto:' + (data.email || el.textContent); });
      }).catch(function () {});
    } catch (e) {}
  })();
})();
