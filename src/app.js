import { DEMO_CATALOG, I18N } from './i18n.js';

const STORAGE_LANG = 'andres_dlt_portfolio_lang';
const STORAGE_THEME = 'andres_dlt_portfolio_theme';

const state = {
  lang: 'es',
  theme: 'light',
  filter: 'all'
};

function readInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'en' || q === 'es') return q;
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === 'en' || saved === 'es') return saved;
  } catch { /* ignore storage errors */ }
  return 'es';
}

function readInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch { /* ignore */ }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', state.lang);
    if (state.filter && state.filter !== 'all') {
      url.searchParams.set('cat', state.filter);
    } else {
      url.searchParams.delete('cat');
    }
    history.replaceState(null, '', url.toString());
  } catch { /* ignore */ }
}

function getTechLabel(id, t) {
  const map = {
    'radiance-sand': t.tech_radiance,
    'raft-chaos-lab': t.tech_raft,
    'vector-atlas-3d': t.tech_vector,
    'micro-gpt-cristal': t.tech_microgpt,
    'repo-metropolis': t.tech_metropolis,
    'criaturas-evolutivas': t.tech_criaturas
  };
  return map[id] || '';
}

function renderCards() {
  const grid = document.getElementById('demo-grid');
  if (!grid) return;
  const t = I18N[state.lang];
  grid.innerHTML = '';

  for (const item of DEMO_CATALOG) {
    const copy = t.demos[item.id];
    const card = document.createElement('article');
    card.className = 'demo-card';
    card.dataset.category = item.category;
    card.dataset.accent = item.accent;
    card.dataset.demoId = item.id;
    card.hidden = state.filter !== 'all' && item.category !== state.filter;

    const demoUrlWithLang = `${item.url}${copy.tryParams}`;

    card.innerHTML = `
      <a class="card-media" href="${demoUrlWithLang}" tabindex="-1" aria-hidden="true">
        <img src="${item.preview}" alt="${copy.alt}" width="960" height="540" loading="lazy">
        <span class="card-tech">${getTechLabel(item.id, t)}</span>
      </a>
      <div class="card-body">
        <div class="card-head">
          <div>
            <h2 class="card-title"><a href="${demoUrlWithLang}">${copy.title}</a></h2>
            <p class="card-sub">${copy.subtitle}</p>
          </div>
        </div>
        <p class="card-note">
          <span class="card-note-label">${t.card30sLabel}</span>
          ${copy.see30s}
        </p>
        <p class="card-why"><strong>${t.cardWhyLabel}:</strong> ${copy.why}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="${demoUrlWithLang}">${t.openDemo} &rarr;</a>
          <a class="btn btn-ghost" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer">${t.viewSource}</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  }
}

function applyTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && typeof t[key] === 'string') {
      el.textContent = t[key];
    }
  });

  const filterBar = document.getElementById('filter-bar');
  if (filterBar) filterBar.setAttribute('aria-label', t.filterAria);

  const btnLang = document.getElementById('btn-lang');
  if (btnLang) {
    btnLang.textContent = state.lang === 'es' ? 'EN' : 'ES';
    btnLang.setAttribute('aria-label', t.langLabel);
  }

  const btnTheme = document.getElementById('btn-theme');
  if (btnTheme) {
    btnTheme.textContent = state.theme === 'dark' ? t.themeLight : t.themeDark;
    btnTheme.setAttribute('aria-label', t.themeLabel);
  }

  renderCards();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const t = I18N[state.lang];
  const btnTheme = document.getElementById('btn-theme');
  if (btnTheme) {
    btnTheme.textContent = state.theme === 'dark' ? t.themeLight : t.themeDark;
  }
}

function setFilter(cat) {
  state.filter = cat;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.filter === cat;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.demo-card').forEach((card) => {
    card.hidden = cat !== 'all' && card.dataset.category !== cat;
  });
  syncUrl();
}

function init() {
  state.lang = readInitialLang();
  state.theme = readInitialTheme();
  const params = new URLSearchParams(window.location.search);
  const qCat = params.get('cat');
  if (['all', 'ai', 'systems', 'graphics'].includes(qCat)) {
    state.filter = qCat;
  }

  applyTheme();
  applyTranslations();
  setFilter(state.filter);

  const btnLang = document.getElementById('btn-lang');
  if (btnLang) {
    btnLang.addEventListener('click', () => {
      state.lang = state.lang === 'es' ? 'en' : 'es';
      try { localStorage.setItem(STORAGE_LANG, state.lang); } catch { /* ignore */ }
      applyTranslations();
      syncUrl();
    });
  }

  const btnTheme = document.getElementById('btn-theme');
  if (btnTheme) {
    btnTheme.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(STORAGE_THEME, state.theme); } catch { /* ignore */ }
      applyTheme();
    });
  }

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter || 'all'));
  });
}

if (typeof document !== 'undefined') {
  init();
}
