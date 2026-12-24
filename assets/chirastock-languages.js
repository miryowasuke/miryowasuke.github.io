(() => {
  const menu = document.querySelector('.cs-languages');
  if (!menu) return;

  function updateLinks() {
    for (const link of menu.querySelectorAll('a[hreflang]')) {
      const url = new URL(link.href);
      url.search = location.search;
      url.hash = location.hash;
      // The original Japanese page has a separate section for the stock demo.
      if (location.hash === '#how' && document.documentElement.lang !== 'ja' && link.hreflang === 'ja') {
        url.hash = 'demo';
      } else if (location.hash === '#demo' && link.hreflang !== 'ja') {
        url.hash = 'how';
      }
      link.href = url.href;
    }
  }

  updateLinks();
  window.addEventListener('hashchange', updateLinks);
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
})();
