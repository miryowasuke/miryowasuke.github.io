(() => {
  const id = 'G-NFBWDCGGG1';
  const key = 'chirastock.analytics.v1';
  const params = new URLSearchParams(location.search);
  const source = params.get('utm_source');
  const tagged = ['youtube', 'instagram', 'tiktok', 'reddit'].includes(source)
    && params.get('utm_medium') === 'organic_social'
    && params.get('utm_campaign') === 'couples01';
  const tags = tagged ? new URLSearchParams({
    utm_source: source, utm_medium: 'organic_social', utm_campaign: 'couples01'
  }).toString() : '';
  const landing = document.querySelector('#how .demo');
  const scope = landing ? document : document.querySelector('#chirastock');
  if (!scope) return;

  const box = document.createElement('aside');
  box.className = 'cs-choice';
  box.setAttribute('aria-label', 'Analytics preferences');
  box.innerHTML = `
    <div>Allow optional analytics?
      <details><summary>How we use data</summary>
        Google Analytics uses cookies to measure visits, demo use and store clicks.
        For tagged visits, we also include the campaign name in store links.
        You can change your choice in the footer. The demo works either way.
        <a href="https://policies.google.com/technologies/partner-sites" rel="noreferrer">Google’s data policy</a>
      </details>
    </div>
    <div><button type="button">Decline</button> <button type="button">Allow</button></div>`;
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'cs-settings';
  settings.textContent = 'Analytics preferences';
  document.querySelector('footer').append(settings);
  const anchor = landing && location.hash === '#how' ? landing : document.querySelector('main');
  anchor.prepend(box);
  const [decline, allow] = box.querySelectorAll('button');
  let enabled = false;
  let usedDemo = false;
  const links = new Map();
  function track(name, fields = {}) {
    if (enabled) window.gtag('event', name, {send_to: id, ...fields});
  }
  scope.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href);
    if (url.pathname === '/chirastock/en.html' && !landing && tagged) {
      url.search = tags;
      link.href = url.href;
    }
    const ios = url.hostname === 'apps.apple.com' && url.pathname.endsWith('/id6756490212');
    const android = url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.chirastock.mobile';
    if (!ios && !android) return;
    links.set(link, {ios, original: link.href});
    link.addEventListener('click', () => track(ios ? 'cs_ios_click' : 'cs_android_click', {
      demo_used: usedDemo ? 'yes' : 'no',
      placement: link.closest('footer') ? 'footer' : link.closest('#download') ? 'download' : 'intro'
    }));
  });
  scope.querySelectorAll('.levels button').forEach(button => {
    button.addEventListener('click', () => {
      if (!enabled || usedDemo) return;
      usedDemo = true;
      track('cs_demo_start');
    });
  });
  scope.querySelector('.demo-download')?.addEventListener('click', () => track('cs_demo_cta'));

  function choose(yes) {
    box.hidden = true;
    if (enabled === yes) return;
    enabled = yes;
    window['ga-disable-' + id] = !yes;
    for (const [link, {ios, original}] of links) {
      const url = new URL(original);
      if (yes && tagged) {
        if (ios) {
          url.pathname = '/app/apple-store/id6756490212';
          url.search = '?pt=128355692&ct=' + source + '_couples01&mt=8';
        } else url.searchParams.set('referrer', tags);
      }
      link.href = url.href;
    }
    if (!yes) {
      window.gtag?.('consent', 'update', {analytics_storage: 'denied'});
      for (const name of ['cs_ga', 'cs_ga_NFBWDCGGG1', '_cs_ga', '_cs_ga_NFBWDCGGG1']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure';
      }
      usedDemo = false;
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    if (!document.getElementById('cs-ga')) {
      window.gtag('js', new Date());
      const script = document.createElement('script');
      script.id = 'cs-ga';
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
    }
    window.gtag('config', id, {
      cookie_prefix: 'cs', cookie_domain: 'none', cookie_expires: 15552000,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname + (tags ? '?' + tags : ''),
      page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    });
    track(landing ? 'cs_landing_view' : 'cs_portfolio_view');
  }
  function save(yes) {
    try { localStorage.setItem(key, yes ? 'yes' : 'no'); } catch {}
    choose(yes);
  }
  decline.onclick = () => save(false);
  allow.onclick = () => save(true);
  settings.onclick = () => { box.hidden = false; decline.focus(); };
  window.addEventListener('storage', e => {
    if (e.key === key && e.newValue !== 'yes') choose(false);
  });
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  if (saved) choose(saved === 'yes');
})();
