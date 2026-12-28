(() => {
  const EXTENSION_ID = 'vsf-injected';

  const PLATFORMS = [
    {
      label: 'YouTube',
      site: 'youtube.com',
      bgAlpha: 'rgba(255,0,0,0.12)',
      borderAlpha: 'rgba(255,0,0,0.45)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="#ff0000"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a3 3 0 0 0-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z"/><polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98"/></svg>`
    },
    {
      label: 'Instagram',
      site: 'instagram.com',
      bgAlpha: 'rgba(193,53,132,0.12)',
      borderAlpha: 'rgba(193,53,132,0.45)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24"><defs><radialGradient id="vsf-ig" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#ffd879"/><stop offset="35%" stop-color="#fc9e47"/><stop offset="65%" stop-color="#e43b6f"/><stop offset="100%" stop-color="#833ab4"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#vsf-ig)"/><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="white" stroke-width="1.8"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="white" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="1.2" fill="white"/></svg>`
    },
    {
      label: 'TikTok',
      site: 'tiktok.com',
      bgAlpha: 'rgba(255,255,255,0.08)',
      borderAlpha: 'rgba(255,255,255,0.3)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.85a8.27 8.27 0 004.84 1.55V7.01a4.85 4.85 0 01-1.07-.32z"/></svg>`
    },
    {
      label: 'Facebook',
      site: 'facebook.com',
      bgAlpha: 'rgba(24,119,242,0.12)',
      borderAlpha: 'rgba(24,119,242,0.45)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#1877F2"/><path d="M16.5 8H14c-.83 0-1 .42-1 1v1.5h3.5l-.5 3.5H13V22h-3.5V14H7v-3.5h2.5V9c0-2.76 1.68-4 4.27-4 1.24 0 2.23.1 2.73.14V8z" fill="white"/></svg>`
    },
    {
      label: 'Reddit',
      site: 'reddit.com',
      bgAlpha: 'rgba(255,69,0,0.12)',
      borderAlpha: 'rgba(255,69,0,0.45)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#FF4500"/><path d="M20 12c0-1.1-.9-2-2-2-.5 0-1 .2-1.3.5-1.3-.9-3.1-1.5-5.1-1.6l.9-4 2.8.6c0 .7.6 1.3 1.3 1.3.7 0 1.3-.6 1.3-1.3s-.6-1.3-1.3-1.3c-.5 0-1 .3-1.2.7L12.1 4l-1.2 5.4c-2 .1-3.8.7-5.1 1.6-.4-.3-.8-.5-1.3-.5-1.1 0-2 .9-2 2 0 .8.4 1.4 1.1 1.8 0 .2-.1.5-.1.7 0 3.1 3.6 5.5 8 5.5s8-2.5 8-5.5c0-.2 0-.5-.1-.7.7-.4 1.1-1 1.1-1.8zm-13.5.5c0-.7.6-1.3 1.3-1.3s1.3.6 1.3 1.3-.6 1.3-1.3 1.3-1.3-.5-1.3-1.3zm7.4 3.5c-.9.9-2.6.9-3.3 0-.2-.2-.2-.5 0-.7.2-.2.5-.2.7 0 .5.5 1.5.5 2 0 .2-.2.5-.2.7 0 .2.2.2.6-.1.7zm-.3-2.2c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3z" fill="white"/></svg>`
    },
    {
      label: 'Vimeo',
      site: 'vimeo.com',
      bgAlpha: 'rgba(26,183,234,0.12)',
      borderAlpha: 'rgba(26,183,234,0.45)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#1ab7ea"/><path d="M19.8 8.3c-.1 2.4-1.8 5.7-5 9.9C11.5 22.5 9 24 7 24c-1.2 0-2.3-1.1-3.1-3.4L2.4 15c-.6-2.3-1.2-3.4-1.9-3.4-.1 0-.7.4-1.5 1.1L0 11.8c.9-.8 3.6-3.5 4.8-3.6 1.3-.1 2.1.7 2.4 2.5.3 1.9.8 5.8 1.4 5.8.4 0 1.3-1.6 2.3-4.7.2-.7.3-1.3.3-1.7 0-1.3-.7-2-2-2-.5 0-1 .1-1.5.3C8.9 5.4 10.9 3 14.2 3c2.4 0 3.7 1.6 3.6 4.7v.6z" fill="white"/></svg>`
    }
  ];

  // Google's `udm` values for the Videos tab. The tab links to `vids` now;
  // `7` is the older value and still works for direct links and bookmarks.
  const VIDEO_UDM_VALUES = ['vids', '7'];

  function isVideoSearchPage() {
    const params = new URLSearchParams(window.location.search);
    return VIDEO_UDM_VALUES.includes(params.get('udm')) || params.get('tbm') === 'vid';
  }

  function getCurrentQuery() {
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  }

  function buildFilterUrl(site) {
    const params = new URLSearchParams(window.location.search);
    const currentQ = params.get('q') || '';
    const baseQ = currentQ.replace(/\s*site:\S+/g, '').trim();
    params.set('q', `${baseQ} site:${site}`);
    if (!params.get('udm')) params.set('tbm', 'vid');
    return `https://www.google.com/search?${params.toString()}`;
  }

  function buildAllSourcesUrl() {
    const params = new URLSearchParams(window.location.search);
    const currentQ = params.get('q') || '';
    params.set('q', currentQ.replace(/\s*site:\S+/g, '').trim());
    if (!params.get('udm')) params.set('tbm', 'vid');
    return `https://www.google.com/search?${params.toString()}`;
  }

  function getActiveSite() {
    const q = getCurrentQuery();
    const match = q.match(/site:(\S+)/);
    return match ? match[1] : null;
  }

  // Find Google's content column left edge to align our bar
  function getContentLeftOffset() {
    const candidates = ['#center_col', '#rcnt', '#rso', '.MjjYud', '#search'];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.left > 0) return Math.round(rect.left) + 'px';
      }
    }
    return '0px';
  }

  // Find Google's content column right edge to constrain our bar width
  function getContentWidth() {
    const candidates = ['#center_col', '#rcnt', '#rso', '.MjjYud', '#search'];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el) return el.offsetWidth + 'px';
    }
    return '100%';
  }

  function createPillBar(activeSite) {
    const bar = document.createElement('div');
    bar.id = EXTENSION_ID;
    bar.className = 'vsf-pill-bar';
    bar.style.paddingLeft = getContentLeftOffset();

    const allBtn = document.createElement('a');
    allBtn.href = buildAllSourcesUrl();
    allBtn.className = 'vsf-btn vsf-btn-all' + (!activeSite ? ' vsf-active-all' : '');
    allBtn.setAttribute('aria-label', 'Show all video sources');
    allBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg><span>All sources</span>`;
    bar.appendChild(allBtn);

    PLATFORMS.forEach(p => {
      const btn = document.createElement('a');
      btn.href = buildFilterUrl(p.site);
      btn.className = 'vsf-btn' + (activeSite === p.site ? ' vsf-active' : '');
      btn.setAttribute('aria-label', `Filter videos from ${p.label}`);
      btn.style.setProperty('--vsf-bg', p.bgAlpha);
      btn.style.setProperty('--vsf-border', p.borderAlpha);
      btn.innerHTML = `${p.icon}<span>${p.label}</span>`;
      bar.appendChild(btn);
    });

    return bar;
  }

  function createTabBar(activeSite) {
    const bar = document.createElement('div');
    bar.id = EXTENSION_ID;
    bar.className = 'vsf-tab-bar';

    const inner = document.createElement('div');
    inner.className = 'vsf-tab-inner';
    inner.style.paddingLeft = getContentLeftOffset();
    bar.appendChild(inner);

    const allBtn = document.createElement('a');
    allBtn.href = buildAllSourcesUrl();
    allBtn.className = 'vsf-tab' + (!activeSite ? ' vsf-tab-active' : '');
    allBtn.setAttribute('aria-label', 'Show all video sources');
    allBtn.innerHTML = `<span>All sources</span>`;
    inner.appendChild(allBtn);

    PLATFORMS.forEach(p => {
      const btn = document.createElement('a');
      btn.href = buildFilterUrl(p.site);
      btn.className = 'vsf-tab' + (activeSite === p.site ? ' vsf-tab-active' : '');
      btn.setAttribute('aria-label', `Filter videos from ${p.label}`);
      btn.innerHTML = `${p.icon}<span>${p.label}</span>`;
      inner.appendChild(btn);
    });

    return bar;
  }

  function findInsertionPoint() {
    // Target the search tab row specifically — not the whole nav/header
    const candidates = [
      '[role="list"][aria-label*="filter"]',
      '.LatpMc',
      '.KP7LCb',
      '#hdtb-sc',
      '.crJ18e',
      '[jsname="M9Bg4d"]',
      '.YmvwI',
      '.T47uwc',
      '#top_nav',
      '#appbar',
    ];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    // Last resort: find the tab row by looking for the element containing the Videos tab
    const allLinks = document.querySelectorAll('a[href*="tbm=vid"], a[href*="udm=vids"], a[href*="udm=7"]');
    for (const link of allLinks) {
      const row = link.closest('div, nav, ul');
      if (row) return row;
    }
    return null;
  }

  function inject(style) {
    if (!isVideoSearchPage()) return;
    if (document.getElementById(EXTENSION_ID)) return;

    const target = findInsertionPoint();
    if (!target) return;

    const activeSite = getActiveSite();
    const bar = style === 'tab' ? createTabBar(activeSite) : createPillBar(activeSite);
    target.parentNode.insertBefore(bar, target.nextSibling);
  }

  function init() {
    chrome.storage.sync.get({ style: 'pill' }, (prefs) => {
      inject(prefs.style);
    });
  }

  init();

  let lastUrl = location.href;
  const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      setTimeout(() => {
        const existing = document.getElementById(EXTENSION_ID);
        if (existing) existing.remove();
        chrome.storage.sync.get({ style: 'pill' }, (prefs) => inject(prefs.style));
      }, 600);
    } else {
      if (isVideoSearchPage() && !document.getElementById(EXTENSION_ID)) {
        chrome.storage.sync.get({ style: 'pill' }, (prefs) => inject(prefs.style));
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
