(function () {
  // Ensure CMS is available
  if (!window.CMS) return;
  const register = window.CMS.registerPreviewTemplate;

  // Post preview
  try {
    register('posts', function ({ entry, widgetFor }) {
      const title = entry.getIn(['data', 'title']) || '';
      const date = entry.getIn(['data', 'date']) || '';
      return React.createElement('div', { className: 'p-6' },
        React.createElement('h1', { className: 'text-2xl mb-2' }, title),
        React.createElement('div', { className: 'text-sm text-gray-400 mb-4' }, date.toString()),
        widgetFor('body')
      );
    });
  } catch (e) {
    console.warn('Could not register posts preview:', e);
  }

  // Pages preview (home, cybersecurity, health & safety)
  try {
    register('pages', function ({ entry, widgetFor }) {
      const title = entry.getIn(['data', 'title']) || '';
      return React.createElement('div', { className: 'p-6' },
        React.createElement('h1', { className: 'text-2xl mb-4' }, title),
        widgetFor('body')
      );
    });
  } catch (e) {
    console.warn('Could not register pages preview:', e);
  }
})();
