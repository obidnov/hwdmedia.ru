// Cookie consent for hwdmedia.ru / hwdmedia.com (all pages, including legacy and 404).
// Yandex Metrika (counter 115132569) loads only after the visitor allows analytics.
// The choice lives in localStorage['hwd-consent'] = {"value": "all" | "necessary", "date": "YYYY-MM-DD"}.
// Any element with [data-consent-open] reopens the banner.
(() => {
  const KEY = 'hwd-consent';
  const COUNTER = 115132569;
  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const T = en ? {
    label: 'Cookie settings',
    text: 'We use cookies and Yandex Metrica to understand how to improve the site. Analytics turns on only with your consent. Details are in our',
    link: 'Privacy Policy',
    allow: 'Allow analytics',
    necessary: 'Necessary only',
  } : {
    label: 'Настройки cookie',
    text: 'Мы используем cookie и Яндекс Метрику, чтобы понимать, как улучшить сайт. Аналитика включается только с вашего согласия. Подробнее — в',
    link: 'Политике обработки персональных данных',
    allow: 'Разрешить аналитику',
    necessary: 'Только необходимые',
  };

  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  };
  const save = value => {
    try { localStorage.setItem(KEY, JSON.stringify({ value, date: new Date().toISOString().slice(0, 10) })); } catch { /* private mode */ }
  };

  const loadMetrika = () => {
    if (window.ym) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (let j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER}`, 'ym');
    window.ym(COUNTER, 'init', { ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
  };

  const clearMetrikaCookies = () => {
    const names = document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n.startsWith('_ym'));
    const host = location.hostname;
    names.forEach(n => ['', host, `.${host}`].forEach(d => {
      document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }));
  };

  // Pixel sizes on purpose: legacy Bootstrap pages set html { font-size: 10px }.
  const CSS = `
.hwd-consent { position: fixed; z-index: 60; left: 16px; right: 16px; bottom: 16px; max-width: 46em; margin-inline: auto; display: flex; flex-wrap: wrap; align-items: center; gap: .75em 1.25em; padding: 1.1em 1.25em; border: 1px solid #ffffff24; border-radius: 1.1em; background: #15142b; color: #f5f6fa; box-shadow: 0 16px 48px #0006; font: max(14px, .875rem)/1.5 Arial, Helvetica, sans-serif; text-align: left; }
.hwd-consent p { flex: 1 1 22em; margin: 0; color: #c0bfdc; font-size: 1em; }
.hwd-consent a { color: #fff; text-decoration: underline; text-underline-offset: .2em; }
.hwd-consent-actions { display: flex; flex-wrap: wrap; gap: .5em; }
.hwd-consent button { min-height: 44px; padding: .6em 1.1em; border: 1px solid #ffffff38; border-radius: .75em; background: transparent; color: #f5f6fa; font: 700 1em/1.2 Arial, Helvetica, sans-serif; cursor: pointer; }
.hwd-consent button:hover { border-color: #a99dff; }
.hwd-consent button.hwd-consent-allow { border-color: #f5f6fa; background: #f5f6fa; color: #15142b; }
.hwd-consent button:focus-visible, .hwd-consent a:focus-visible { outline: 3px solid #b1a5ff; outline-offset: 3px; }
@media (max-width: 640px) { .hwd-consent { left: 10px; right: 10px; bottom: 10px; } .hwd-consent-actions, .hwd-consent button { flex: 1 1 auto; } }`;

  let banner = null;
  const show = () => {
    if (banner) return;
    if (!document.getElementById('hwd-consent-style')) {
      const style = document.createElement('style');
      style.id = 'hwd-consent-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    banner = document.createElement('section');
    banner.className = 'hwd-consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', T.label);
    banner.innerHTML = `<p>${T.text} <a href="/privacy.html">${T.link}</a>.</p>`
      + `<div class="hwd-consent-actions"><button type="button" class="hwd-consent-allow">${T.allow}</button>`
      + `<button type="button" class="hwd-consent-necessary">${T.necessary}</button></div>`;
    banner.querySelector('.hwd-consent-allow').addEventListener('click', () => {
      save('all');
      close();
      loadMetrika();
    });
    banner.querySelector('.hwd-consent-necessary').addEventListener('click', () => {
      const hadAnalytics = Boolean(window.ym);
      save('necessary');
      close();
      clearMetrikaCookies();
      if (hadAnalytics) location.reload(); // stop the already running counter
    });
    document.body.append(banner);
  };
  const close = () => { banner?.remove(); banner = null; };

  // Contact clicks become Metrika goals; window.ym exists only after consent.
  const GOALS = [['a[href^="mailto:"]', 'contact-email'], ['a[href^="tel:"]', 'contact-phone'], ['a[href^="https://t.me/"]', 'contact-telegram']];

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('[data-consent-open]')) {
      event.preventDefault();
      show();
      return;
    }
    const goal = window.ym && GOALS.find(([selector]) => event.target.closest(selector));
    if (goal) window.ym(COUNTER, 'reachGoal', goal[1], { page: location.pathname });
  });

  const start = () => {
    const choice = read();
    if (choice?.value === 'all') loadMetrika();
    else if (!choice) show();
  };
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
