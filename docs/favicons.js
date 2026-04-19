(() => {
  const faviconLinks = [
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/logo/favicon-16x16.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/logo/favicon-32x32.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/logo/apple-touch-icon.png' },
    { rel: 'manifest', href: '/logo/site.webmanifest' },
  ];

  const upsertLink = (attributes) => {
    const selector = [
      `link[rel="${attributes.rel}"]`,
      attributes.sizes ? `[sizes="${attributes.sizes}"]` : '',
    ].join('');

    let link = document.head.querySelector(selector);
    if (!link) {
      link = document.createElement('link');

      document.head.appendChild(link);
    };

    Object.entries(attributes).forEach(([key, value]) => {
      link.setAttribute(key, value);
    });
  };

  const applyFavicons = () => {
    faviconLinks.forEach(upsertLink);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyFavicons, { once: true });
  else applyFavicons();
})();