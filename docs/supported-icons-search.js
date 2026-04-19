(() => {
  const PAGE_SELECTOR = '[data-supported-icons-page]';

  const normalize = (value) => value.trim().toLowerCase();

  const mountSearch = () => {
    const page = document.querySelector(PAGE_SELECTOR);
    if (!page || page.dataset.searchMounted === 'true') return;

    page.dataset.searchMounted = 'true';

    const input = page.querySelector('[data-supported-icons-input]');
    const summary = page.querySelector('[data-supported-icons-summary]');
    const emptyState = page.querySelector('[data-supported-icons-empty]');
    const results = page.querySelector('[data-supported-icons-results]');
    const resultsList = page.querySelector('[data-supported-icons-results-list]');
    const directoryNav = document.querySelector('[data-supported-icons-directory-nav]');
    const directory = document.querySelector('[data-supported-icons-directory]');
    const groups = Array.from(document.querySelectorAll('[data-icon-group]'));
    const items = Array.from(document.querySelectorAll('[data-icon-item]'));
    if (!input || !summary || !emptyState || !results || !resultsList || !directoryNav || !directory || items.length === 0) return;

    const setVisibility = (element, visible, displayValue = '') => {
      if (!element) return;

      element.style.display = visible ? displayValue : 'none';
    };

    const updateUrl = (value) => {
      const url = new URL(window.location.href);

      if (value) url.searchParams.set('icon', value);
      else url.searchParams.delete('icon');

      window.history.replaceState({}, '', url);
    };

    const updateSummary = (visibleCount, rawValue) => {
      if (!rawValue) {
        summary.textContent = `${items.length} total icons`;

        return;
      };

      const iconLabel = visibleCount === 1 ? 'icon' : 'icons';
      summary.textContent = `${visibleCount} ${iconLabel} matching '${rawValue}'`;
    };

    const applyFilter = () => {
      const rawValue = input.value.trim();
      const query = normalize(rawValue);
      const matches = items.filter((item) => {
        const iconName = normalize(item.dataset.iconName || item.textContent || '');

        return !query || iconName.includes(query);
      });

      const visibleCount = matches.length;

      if (!query) {
        resultsList.replaceChildren();

        setVisibility(results, false);
        setVisibility(emptyState, false);
        setVisibility(directoryNav, true);
        setVisibility(directory, true);
        updateSummary(visibleCount, rawValue);
        updateUrl(rawValue);

        return;
      };

      const fragment = document.createDocumentFragment();
      matches.forEach((item) => {
        fragment.appendChild(item.cloneNode(true));
      });

      resultsList.replaceChildren(fragment);

      setVisibility(directoryNav, false);
      setVisibility(directory, false);
      setVisibility(results, visibleCount > 0);
      setVisibility(emptyState, visibleCount === 0);
      updateSummary(visibleCount, rawValue);
      updateUrl(rawValue);
    };

    input.addEventListener('input', applyFilter);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && input.value) {
        input.value = '';

        applyFilter();
      };
    });

    const initialQuery = new URL(window.location.href).searchParams.get('icon');
    if (initialQuery) input.value = initialQuery;

    applyFilter();
  };

  let scheduled = false;
  const scheduleMount = () => {
    if (scheduled) return;

    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;

      mountSearch();
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleMount, { once: true });
  else scheduleMount();

  const observer = new MutationObserver(scheduleMount);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener('pageshow', scheduleMount);
  window.addEventListener('popstate', scheduleMount);
})();