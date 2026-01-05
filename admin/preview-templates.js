(function () {
  // Ensure CMS is available
  if (!window.CMS) return;
  const register = window.CMS.registerPreviewTemplate;

  // Post preview
  try {
    register('posts', function ({ entry, widgetFor }) {
      const title = entry.getIn(['data', 'title']) || '';
      const date = entry.getIn(['data', 'date']) || '';
      const summary = entry.getIn(['data', 'summary']) || '';
      const tags = entry.getIn(['data', 'tags']) || [];
      const thumb = entry.getIn(['data', 'thumb']) || '';

      return React.createElement('article', { className: 'max-w-4xl mx-auto p-6' },
        thumb ? React.createElement('img', { src: thumb, className: 'mb-4 rounded' }) : null,
        React.createElement('h1', { className: 'text-3xl font-display mb-2' }, title),
        React.createElement('div', { className: 'text-sm text-gray-400 mb-4' }, date ? new Date(date).toLocaleDateString() : ''),
        summary ? React.createElement('p', { className: 'mb-4 text-gray-200' }, summary) : null,
        tags && tags.length ? React.createElement('div', { className: 'mb-4' }, tags.map(function (t) { return React.createElement('span', { key: t, className: 'inline-block mr-2 text-sm text-brand-400' }, '#' + t); })) : null,
        React.createElement('div', { className: 'prose' }, widgetFor('body'))
      );
    });
  } catch (e) {
    console.warn('Could not register posts preview:', e);
  }

  // Page previews for file-based pages
  ['home', 'cybersecurity', 'health_safety'].forEach(function (name) {
    try {
      register(name, function ({ entry, widgetFor }) {
        const title = entry.getIn(['data', 'title']) || '';
        return React.createElement('main', { className: 'max-w-4xl mx-auto p-6' },
          React.createElement('h1', { className: 'text-3xl font-display mb-6' }, title),
          widgetFor('body')
        );
      });
    } catch (e) {
      console.warn('Could not register page preview for', name, e);
    }
  });
})();
