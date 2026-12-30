import { DEMO_CATALOG, REPO_CATALOG, I18N } from './i18n.js';

const STORAGE_LANG = 'andres_dlt_portfolio_lang';
const STORAGE_THEME = 'andres_dlt_portfolio_theme';
const VALID_FILTERS = ['all', 'ai', 'systems', 'graphics', 'fullstack'];

const state = {
  lang: 'es',
  theme: 'light',
  filter: 'all',
  query: ''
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
    if (state.query.trim()) {
      url.searchParams.set('q', state.query.trim());
    } else {
      url.searchParams.delete('q');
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

function getCategoryLabel(cat, t) {
  const map = {
    ai: t.catLabel_ai,
    systems: t.catLabel_systems,
    graphics: t.catLabel_graphics,
    fullstack: t.catLabel_fullstack
  };
  return map[cat] || cat;
}

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function matchesSearch(item, query) {
  // Search both languages so sharing a query or switching languages preserves matches.
  const labels = Object.values(I18N).flatMap(t => {
    const copy = t.demos[item.id] || t.repos[item.id];
    return [copy.title, copy.desc, copy.subtitle, copy.see30s, getTechLabel(item.id, t), getCategoryLabel(item.category, t)];
  });
  const haystack = normalize([item.id, item.name, item.lang, item.keywords, ...labels].join(' '));
  return normalize(query.trim()).split(/\s+/).every(term => haystack.includes(term));
}

function renderCards() {
  const grid = document.getElementById('demo-grid');
  if (!grid) return;
  const t = I18N[state.lang];
  grid.innerHTML = '';

  let visibleCount = 0;
  for (const item of DEMO_CATALOG) {
    const copy = t.demos[item.id];
    const tech = getTechLabel(item.id, t);
    const catOk = state.filter === 'all' || item.category === state.filter;
    const searchOk = matchesSearch(item, state.query);
    const visible = catOk && searchOk;
    if (visible) visibleCount += 1;

    const card = document.createElement('article');
    card.className = 'demo-card';
    card.dataset.category = item.category;
    card.dataset.accent = item.accent;
    card.dataset.demoId = item.id;
    card.hidden = !visible;

    const demoUrlWithLang = `${item.url}${copy.tryParams}`;

    card.innerHTML = `
      <a class="card-media" href="${demoUrlWithLang}" tabindex="-1" aria-hidden="true">
        <img src="${item.preview}" alt="${copy.alt}" width="960" height="540" loading="lazy">
        <span class="card-tech">${tech}</span>
      </a>
      <div class="card-body">
        <div class="card-head">
          <div>
            <h3 class="card-title"><a href="${demoUrlWithLang}">${copy.title}</a></h3>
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

  const featuredSection = document.getElementById('featured-section');
  if (featuredSection) featuredSection.hidden = visibleCount === 0;
  return visibleCount;
}

function renderRepos() {
  const grid = document.getElementById('repo-grid');
  if (!grid) return 0;
  const t = I18N[state.lang];
  grid.innerHTML = '';

  let visibleCount = 0;
  for (const item of REPO_CATALOG) {
    const copy = t.repos[item.id];
    const targetUrl = item.id === 'hafek' ? new URL('/' + state.lang, item.url).href : item.url;
    const catLabel = getCategoryLabel(item.category, t);
    const catOk = state.filter === 'all' || item.category === state.filter;
    const searchOk = matchesSearch(item, state.query);
    const visible = catOk && searchOk;
    if (visible) visibleCount += 1;

    const card = document.createElement('article');
    card.className = 'repo-card';
    card.dataset.category = item.category;
    card.dataset.repoId = item.id;
    card.hidden = !visible;

    card.innerHTML = `
      <div class="repo-top">
        <span class="repo-badge" data-cat="${item.category}">${catLabel}</span>
        <span class="repo-lang mono">${item.lang}</span>
      </div>
      <h3 class="repo-title"><a href="${targetUrl}" target="_blank" rel="noopener noreferrer">${copy.title}</a></h3>
      <p class="repo-slug mono">${item.name}</p>
      <p class="repo-desc">${copy.desc}</p>
      <div class="repo-actions">
        <a class="btn btn-xs btn-primary" href="${targetUrl}" target="_blank" rel="noopener noreferrer">${item.privateSource ? (state.lang === 'es' ? 'Visitar Hafek' : 'Visit Hafek') : t.openDemo} &rarr;</a>
        ${item.privateSource ? '' : `<a class="btn btn-xs btn-ghost" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer">${t.viewSource}</a>`}
      </div>
    `;
    grid.appendChild(card);
  }

  const archiveSection = document.getElementById('archive-section');
  if (archiveSection) archiveSection.hidden = visibleCount === 0;
  return visibleCount;
}

function updateEmptyState(featuredVisible, reposVisible) {
  const empty = document.getElementById('empty-state');
  const total = featuredVisible + reposVisible;
  const count = document.getElementById('results-count');
  if (count) count.textContent = state.lang === 'es'
    ? `${total} de ${DEMO_CATALOG.length + REPO_CATALOG.length} proyectos`
    : `${total} of ${DEMO_CATALOG.length + REPO_CATALOG.length} projects`;
  if (!empty) return;
  empty.hidden = featuredVisible + reposVisible > 0;
}

function renderAll() {
  const featuredVisible = renderCards();
  const reposVisible = renderRepos();
  updateEmptyState(featuredVisible, reposVisible);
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

  const search = document.getElementById('repo-search');
  if (search) {
    search.placeholder = t.searchPlaceholder;
    search.setAttribute('aria-label', t.searchLabel);
  }

  const btnLang = document.getElementById('btn-lang');
  if (btnLang) {
    btnLang.textContent = state.lang === 'es' ? 'EN' : 'ES';
    btnLang.setAttribute('aria-label', btnLang.textContent + ' · ' + t.langLabel);
  }

  applyTheme();
  renderAll();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const t = I18N[state.lang];
  const btnTheme = document.getElementById('btn-theme');
  if (btnTheme) {
    btnTheme.textContent = state.theme === 'dark' ? t.themeLight : t.themeDark;
    btnTheme.setAttribute('aria-label', btnTheme.textContent + ' · ' + t.themeLabel);
  }
}

function setFilter(cat) {
  state.filter = VALID_FILTERS.includes(cat) ? cat : 'all';
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.filter === state.filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderAll();
  syncUrl();
}

function init() {
  state.lang = readInitialLang();
  state.theme = readInitialTheme();
  const params = new URLSearchParams(window.location.search);
  const qCat = params.get('cat');
  if (VALID_FILTERS.includes(qCat)) {
    state.filter = qCat;
  }
  const qSearch = params.get('q');
  if (qSearch) {
    state.query = qSearch;
  }

  applyTranslations();

  const search = document.getElementById('repo-search');
  if (search) {
    search.value = state.query;
    search.addEventListener('input', () => {
      state.query = search.value;
      renderAll();
      syncUrl();
    });
  }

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
