// Counts visits without cookies. Each number is a plain total; nothing about the visitor is sent.
(() => {
  const BASE = 'https://abacus.jasoncameron.dev/hit/pocketdroid-site/';
  const store = (area) => {
    try { area.setItem('pd-test', '1'); area.removeItem('pd-test'); return area; } catch { return null; }
  };
  const local = store(window.localStorage);
  const session = store(window.sessionStorage);

  // The owner opens the page once with ?owner so their own visits do not count.
  if (new URLSearchParams(location.search).has('owner')) local?.setItem('pd-owner', '1');
  if (local?.getItem('pd-owner') || navigator.webdriver || navigator.globalPrivacyControl) return;
  if (location.hostname !== 'mdraiyanuddinad65.github.io') return;

  const hit = (key) => fetch(BASE + key, { keepalive: true, referrerPolicy: 'no-referrer' }).catch(() => {});

  const source = () => {
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* unreadable */ }
    if (!host || host === location.hostname) return 'direct';
    const known = [
      ['google', /(^|\.)google\./], ['github', /(^|\.)github\.(com|io)$/], ['facebook', /(^|\.)(facebook|fb|messenger)\.com$/],
      ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/], ['bing', /(^|\.)bing\.com$/],
      ['ai', /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/],
    ];
    return (known.findLast(([, re]) => re.test(host)) || ['other'])[0];
  };

  if (!session?.getItem('pd-seen')) {
    session?.setItem('pd-seen', '1');
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
    hit('visits');
    hit(`day-${day}`);
    hit(`from-${source()}`);
    if (local && !local.getItem('pd-visitor')) {
      local.setItem('pd-visitor', '1');
      hit('visitors');
    }
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('[data-download]')) hit('download-clicks');
  });
})();
