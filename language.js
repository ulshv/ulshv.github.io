(() => {
  const key = 'portfolio-language';
  const root = document.documentElement;
  const alternate = document.querySelector('link[rel="alternate"][hreflang="ru"]');
  const readPreference = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;

    const locale = event.target.closest('[data-select-language]')?.getAttribute('data-select-language');
    if (locale !== 'en' && locale !== 'ru') return;
    try {
      localStorage.setItem(key, locale);
    } catch {
      // The language links continue to work if storage is unavailable.
    }
  });

  if (root.dataset.localeRedirect !== 'true' || !(alternate instanceof HTMLLinkElement)) return;

  const preference = readPreference();
  const wantsRussian = preference === 'ru' ||
    (preference !== 'en' && /^ru(?:-|$)/i.test(navigator.language));
  if (wantsRussian) {
    const target = new URL(new URL(alternate.href).pathname, location.origin);
    target.search = location.search;
    target.hash = location.hash;
    location.replace(target);
  }
})();
