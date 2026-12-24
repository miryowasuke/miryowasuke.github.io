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

  // Only the labels vary by language. Consent and campaign handling are shared.
  const messages = {
    en: {
      label: 'Analytics preferences',
      prompt: 'Allow optional analytics?',
      summary: 'How we use data',
      description: 'Google Analytics uses cookies to measure visits, demo use and store clicks. For tagged visits, we also include the campaign name in store links. You can change your choice in the footer. The demo works either way.',
      policy: 'Google’s data policy',
      decline: 'Decline',
      allow: 'Allow'
    },
    'es-MX': {
      label: 'Preferencias de análisis de uso',
      prompt: '¿Permites que analicemos el uso del sitio? Es opcional.',
      summary: 'Cómo usamos los datos',
      description: 'Google Analytics usa cookies para medir las visitas, el uso de la demo y los clics en los enlaces a las tiendas. Si llegas desde un enlace de campaña, añadimos el nombre de la campaña a los enlaces a las tiendas. Puedes cambiar tu decisión al pie de la página. La demo funciona en ambos casos.',
      policy: 'Cómo usa Google los datos',
      decline: 'Rechazar',
      allow: 'Permitir'
    },
    'fr-FR': {
      label: 'Préférences de mesure d’audience',
      prompt: 'Acceptez-vous la mesure d’audience ? Elle est facultative.',
      summary: 'Comment nous utilisons vos données',
      description: 'Google Analytics utilise des cookies pour mesurer les visites, l’utilisation de la démo et les clics vers les boutiques. Si vous arrivez par un lien de campagne, nous ajoutons le nom de la campagne aux liens vers les boutiques. Vous pouvez modifier votre choix en bas de page. La démo fonctionne dans les deux cas.',
      policy: 'Utilisation des données par Google',
      decline: 'Refuser',
      allow: 'Accepter'
    },
    'pt-BR': {
      label: 'Preferências de análise de uso',
      prompt: 'Permitir a análise de uso do site? É opcional.',
      summary: 'Como usamos os dados',
      description: 'O Google Analytics usa cookies para medir as visitas, o uso da demonstração e os cliques nos links das lojas. Se você chegou por um link de campanha, também incluímos o nome da campanha nos links das lojas. Você pode mudar sua escolha no rodapé. A demonstração funciona nos dois casos.',
      policy: 'Como o Google usa os dados',
      decline: 'Recusar',
      allow: 'Permitir'
    },
    ko: {
      label: '이용 통계 설정',
      prompt: '사이트 이용 분석을 허용하시겠어요? 선택 사항입니다.',
      summary: '데이터 이용 방법',
      description: 'Google 애널리틱스는 쿠키를 사용해 방문 횟수, 데모 이용 현황, 앱 스토어 링크 클릭 횟수를 측정합니다. 캠페인 링크로 방문하신 경우 스토어 링크에도 캠페인 이름을 추가합니다. 페이지 하단에서 언제든지 설정을 변경할 수 있습니다. 허용하지 않아도 데모를 이용할 수 있습니다.',
      policy: 'Google의 데이터 이용 방법',
      decline: '거부',
      allow: '허용'
    },
    ru: {
      label: 'Настройки аналитики',
      prompt: 'Разрешить сбор статистики? Это необязательно.',
      summary: 'Как мы используем данные',
      description: 'Google Analytics использует файлы cookie, чтобы учитывать посещения сайта, работу с демоверсией и переходы в магазины приложений. Если вы пришли по ссылке с меткой кампании, мы добавляем название кампании и в ссылки на магазины. Изменить решение можно внизу страницы. Демоверсия работает в любом случае.',
      policy: 'Как Google использует данные',
      decline: 'Отклонить',
      allow: 'Разрешить'
    },
    ar: {
      label: 'إعدادات تحليل الاستخدام',
      prompt: 'هل تسمح بتحليل استخدام الموقع؟ الموافقة اختيارية.',
      summary: 'كيف نستخدم البيانات',
      description: 'تستخدم خدمة «إحصاءات Google» ملفات تعريف الارتباط لقياس عدد الزيارات واستخدام العرض التجريبي والنقرات على روابط متاجر التطبيقات. إذا وصلت إلى الموقع عبر رابط يحمل اسم الحملة، نضيف اسم الحملة أيضًا إلى روابط المتاجر. يمكنك تغيير اختيارك في أسفل الصفحة. يعمل العرض التجريبي في الحالتين.',
      policy: 'كيف تستخدم Google البيانات',
      decline: 'رفض',
      allow: 'سماح'
    },
    vi: {
      label: 'Tùy chọn phân tích lượt sử dụng',
      prompt: 'Bạn có cho phép phân tích việc sử dụng trang web không? Bạn có thể từ chối.',
      summary: 'Cách chúng tôi sử dụng dữ liệu',
      description: 'Google Analytics dùng cookie để đo lượt truy cập, mức độ sử dụng bản dùng thử và số lượt nhấp vào liên kết đến các cửa hàng ứng dụng. Nếu bạn truy cập qua liên kết có gắn thẻ chiến dịch, chúng tôi cũng thêm tên chiến dịch vào các liên kết đến cửa hàng. Bạn có thể thay đổi lựa chọn ở cuối trang. Bản dùng thử vẫn hoạt động dù bạn chọn cách nào.',
      policy: 'Cách Google sử dụng dữ liệu',
      decline: 'Từ chối',
      allow: 'Cho phép'
    },
    'zh-Hans': {
      label: '使用情况分析设置',
      prompt: '是否允许分析网站使用情况？你可以选择拒绝。',
      summary: '我们如何使用数据',
      description: 'Google Analytics 使用 Cookie 统计网站访问次数、演示功能的使用情况以及应用商店链接的点击次数。如果你通过带有推广活动标记的链接访问本站，我们还会在应用商店链接中添加活动名称。你可以在页面底部更改选择。无论是否允许，都可以体验演示功能。',
      policy: 'Google 如何使用数据',
      decline: '拒绝',
      allow: '允许'
    },
    'zh-Hant': {
      label: '使用情況分析設定',
      prompt: '是否允許分析網站使用情況？你可以選擇拒絕。',
      summary: '我們如何使用資料',
      description: 'Google Analytics 會使用 Cookie 統計網站瀏覽次數、試用示範功能的情況，以及應用程式商店連結的點擊次數。如果你透過帶有行銷活動標記的連結造訪本站，我們也會在商店連結中加入活動名稱。你可以在頁尾變更選擇。無論是否允許，都能試用示範功能。',
      policy: 'Google 如何使用資料',
      decline: '拒絕',
      allow: '允許'
    }
  };
  const lang = document.documentElement.lang;
  const copy = Object.hasOwn(messages, lang) ? messages[lang] : messages.en;

  const box = document.createElement('aside');
  box.className = 'cs-choice';
  box.setAttribute('aria-label', copy.label);
  box.innerHTML = `
    <div>${copy.prompt}
      <details><summary>${copy.summary}</summary>
        ${copy.description}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noreferrer">${copy.policy}</a>
      </details>
    </div>
    <div><button type="button">${copy.decline}</button> <button type="button">${copy.allow}</button></div>`;
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'cs-settings';
  settings.textContent = copy.label;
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
    // Local previews must never send visits to the live property.
    if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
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
