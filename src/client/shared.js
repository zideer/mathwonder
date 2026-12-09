/**
 * MathWonder · shared island utilities
 * Mobile navigation, command-palette style search, favourites, reading progress
 * and small toasts. Everything is stored locally — the site has no backend.
 */

const BASE = document.body.dataset.base || '/';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const FAV_KEY = 'mw:favorites';
const PROGRESS_KEY = 'mw:progress';
const SEARCH_INDEX_URL = `${BASE}assets/data/search-index.json`;

/* --------------------------------------------------------------- storage */

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return value ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

/* ----------------------------------------------------------------- toast */

let toastTimer = 0;

export function toast(message) {
  const el = $('[data-toast]');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2400);
}

/* ---------------------------------------------------------------- header */

function initHeader() {
  const header = $('[data-header]');
  if (!header) return;

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    document.body.classList.toggle('nav-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  $$('a', menu).forEach((link) => link.addEventListener('click', () => setOpen(false)));

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1020 && !menu.hidden) setOpen(false);
  });
}

/* ---------------------------------------------------------------- search */

function initSearch() {
  const dialog = $('#search-dialog');
  if (!dialog) return;

  const input = $('#site-search', dialog);
  const form = $('[data-search-form]', dialog);
  const results = $('[data-search-results]', dialog);
  const status = $('[data-search-status]', dialog);
  const suggest = $('[data-search-suggest]', dialog);
  const closeBtn = $('[data-search-close]', dialog);

  let index = null;
  let loading = false;

  const open = () => {
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    window.setTimeout(() => input?.focus(), 40);
    loadIndex();
  };

  const close = () => {
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  async function loadIndex() {
    if (index || loading) return;
    loading = true;
    status.textContent = '正在整理小岛的地图…';
    try {
      const response = await fetch(SEARCH_INDEX_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      index = await response.json();
      status.textContent = '';
      if (input.value.trim()) render(input.value);
    } catch (error) {
      status.textContent = '搜索地图暂时没有加载成功，请刷新页面再试。';
    } finally {
      loading = false;
    }
  }

  function score(item, query) {
    const title = item.title.toLowerCase();
    const tags = (item.tags || []).join(' ').toLowerCase();
    const text = (item.text || '').toLowerCase();
    let value = 0;
    if (title === query) value += 12;
    else if (title.includes(query)) value += 8;
    if (tags.includes(query)) value += 5;
    if (text.includes(query)) value += 3;
    if ((item.topicName || '').toLowerCase().includes(query)) value += 2;
    return value;
  }

  function render(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) {
      results.innerHTML = '';
      status.textContent = '';
      suggest.hidden = false;
      return;
    }
    suggest.hidden = true;
    if (!index) {
      status.textContent = '正在整理小岛的地图…';
      return;
    }

    const matches = index
      .map((item) => ({ item, value: score(item, query) }))
      .filter((entry) => entry.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);

    status.textContent = matches.length
      ? `找到 ${matches.length} 篇相关的文章`
      : `没有找到和“${rawQuery.trim()}”有关的文章`;
    results.innerHTML = '';

    if (!matches.length) {
      const empty = document.createElement('li');
      empty.className = 'search-empty';
      empty.textContent = '试试“分数”“规律”“圆周率”，或者换一个更短的关键词。';
      results.append(empty);
      return;
    }

    for (const { item } of matches) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.url;

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = '';
      img.width = 64;
      img.height = 52;
      img.loading = 'lazy';

      const copy = document.createElement('span');
      copy.className = 'search-results__copy';
      const title = document.createElement('strong');
      title.textContent = item.title;
      const meta = document.createElement('small');
      const grade = item.grades?.length
        ? item.grades[0] === item.grades[1]
          ? `${item.grades[0]} 年级`
          : `${item.grades[0]}-${item.grades[1]} 年级`
        : '';
      meta.textContent = [item.topicName, grade, `${item.minutes} 分钟`].filter(Boolean).join(' · ');
      copy.append(title, meta);
      link.append(img, copy);
      li.append(link);
      results.append(li);
    }
  }

  $$('[data-search-open]').forEach((button) => button.addEventListener('click', open));
  closeBtn?.addEventListener('click', close);

  input?.addEventListener('input', () => render(input.value));
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    render(input.value);
    const first = results.querySelector('a');
    if (first && input.value.trim()) {
      // Keep the dialog usable: Enter follows the best match.
      window.location.href = first.href;
    }
  });

  $$('[data-search-term]', dialog).forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.searchTerm || '';
      render(input.value);
      input.focus();
    });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  window.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (event.key === '/' && !typing && !dialog.open) {
      event.preventDefault();
      open();
    }
  });
}

/* ------------------------------------------------------------- favourites */

export function getFavorites() {
  const value = readJSON(FAV_KEY, []);
  return Array.isArray(value) ? value : [];
}

function syncFavorites() {
  const favorites = new Set(getFavorites());
  $$('[data-fav]').forEach((button) => {
    const active = favorites.has(button.dataset.fav);
    button.setAttribute('aria-pressed', String(active));
    const text = button.querySelector('.favbtn__text');
    if (text && text.textContent.trim()) text.textContent = active ? '已收藏' : '收藏';
    button.setAttribute('aria-label', active ? '取消收藏这篇文章' : '收藏这篇文章');
  });
  $$('[data-fav-count]').forEach((el) => {
    el.textContent = String(favorites.size);
  });
}

function toggleFavorite(slug) {
  if (!slug) return;
  const favorites = getFavorites();
  const set = new Set(favorites);
  const added = !set.has(slug);
  if (added) set.add(slug);
  else set.delete(slug);
  writeJSON(FAV_KEY, [...set]);
  syncFavorites();
  document.dispatchEvent(new CustomEvent('mw:favorites', { detail: { favorites: [...set] } }));
  toast(added ? '已收藏。可以在「探索全部」里找到它。' : '已取消收藏。');
}

function initFavorites() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-fav]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(button.dataset.fav);
  });
  syncFavorites();
}

/* --------------------------------------------------------------- progress */

export function getProgress() {
  const value = readJSON(PROGRESS_KEY, {});
  return value && typeof value === 'object' ? value : {};
}

export function saveProgress(slug, entry) {
  if (!slug) return;
  const progress = getProgress();
  progress[slug] = { ...progress[slug], ...entry, updated: Date.now() };
  writeJSON(PROGRESS_KEY, progress);
}

export function getContinueReading() {
  const entries = Object.entries(getProgress())
    .map(([slug, entry]) => ({ slug, ...entry }))
    .filter((entry) => entry.percent > 2 && entry.percent < 99);
  entries.sort((a, b) => (b.updated || 0) - (a.updated || 0));
  return entries[0] || null;
}

export function renderContinue(container = $('[data-continue]')) {
  if (!container) return;
  const entry = getContinueReading();
  if (!entry) {
    container.hidden = true;
    return;
  }

  container.innerHTML = '';
  const link = document.createElement('a');
  link.className = 'continue-card';
  link.href = `${BASE}articles/${entry.slug}/`;

  if (entry.image) {
    const img = document.createElement('img');
    img.src = entry.image;
    img.alt = '';
    img.width = 62;
    img.height = 50;
    img.loading = 'lazy';
    link.append(img);
  }

  const copy = document.createElement('span');
  copy.className = 'continue-card__copy';
  const label = document.createElement('small');
  label.textContent = `继续阅读 · 已读 ${Math.round(entry.percent)}%`;
  const title = document.createElement('strong');
  title.textContent = entry.title || '回到上次读到的文章';
  copy.append(label, title);

  const bar = document.createElement('span');
  bar.className = 'continue-card__bar';
  const fill = document.createElement('i');
  fill.style.width = `${Math.min(100, Math.round(entry.percent))}%`;
  bar.append(fill);

  const cta = document.createElement('span');
  cta.className = 'continue-card__link';
  cta.textContent = '继续 →';

  link.append(copy, bar, cta);
  container.append(link);
  container.hidden = false;
}

/* ------------------------------------------------------------------- init */

initHeader();
initSearch();
initFavorites();
renderContinue();

document.addEventListener('mw:favorites', syncFavorites);
window.addEventListener('storage', (event) => {
  if (event.key === FAV_KEY) syncFavorites();
});