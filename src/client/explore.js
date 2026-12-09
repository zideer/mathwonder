/**
 * Explore index: keyword search, topic/grade/difficulty filters, sorting,
 * favourites-only view and shareable URL state.
 */
import { getFavorites, renderContinue } from './shared.js';

const grid = document.getElementById('explore-grid');
if (grid) init();

function init() {
  const cards = Array.from(grid.querySelectorAll('[data-article-card]'));
  cards.forEach((card, index) => {
    card.dataset.order = String(index);
  });

  const searchInput = document.getElementById('explore-search');
  const clearSearch = document.querySelector('[data-search-clear]');
  const topicChips = Array.from(document.querySelectorAll('[data-filter-topic]'));
  const gradeSelect = document.querySelector('[data-filter-grade]');
  const levelSelect = document.querySelector('[data-filter-level]');
  const sortSelect = document.querySelector('[data-sort]');
  const favToggle = document.querySelector('[data-filter-fav]');
  const favCount = document.querySelector('[data-fav-count]');
  const resultCount = document.querySelector('[data-result-count]');
  const resetButtons = Array.from(document.querySelectorAll('[data-filter-reset]'));
  const emptyState = document.querySelector('[data-empty]');

  const defaults = { q: '', topic: 'all', grade: 'all', level: 'all', sort: 'recommend', fav: false };
  const state = { ...defaults };
  const params = new URLSearchParams(window.location.search);

  state.q = params.get('q') || '';
  state.topic = params.get('topic') || 'all';
  state.grade = params.get('grade') || 'all';
  state.level = params.get('level') || 'all';
  state.sort = params.get('sort') || 'recommend';
  state.fav = params.get('fav') === '1';

  if (searchInput) searchInput.value = state.q;
  if (gradeSelect) gradeSelect.value = state.grade;
  if (levelSelect) levelSelect.value = state.level;
  if (sortSelect) sortSelect.value = state.sort;

  const syncControls = () => {
    topicChips.forEach((chip) => {
      const active = chip.dataset.filterTopic === state.topic;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    favToggle?.setAttribute('aria-pressed', String(state.fav));
    if (favCount) favCount.textContent = String(getFavorites().length);
    if (clearSearch) clearSearch.hidden = !state.q;
  };

  const updateUrl = () => {
    const next = new URLSearchParams();
    if (state.q) next.set('q', state.q);
    if (state.topic !== 'all') next.set('topic', state.topic);
    if (state.grade !== 'all') next.set('grade', state.grade);
    if (state.level !== 'all') next.set('level', state.level);
    if (state.sort !== 'recommend') next.set('sort', state.sort);
    if (state.fav) next.set('fav', '1');
    const query = next.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}`;
    window.history.replaceState(null, '', url);
  };

  const hasFilters = () =>
    Boolean(state.q) ||
    state.topic !== 'all' ||
    state.grade !== 'all' ||
    state.level !== 'all' ||
    state.fav;

  const apply = () => {
    const favorites = new Set(getFavorites());
    const query = state.q.trim().toLowerCase();

    const visible = [];
    cards.forEach((card) => {
      const matchesQuery = !query || (card.dataset.search || '').toLowerCase().includes(query);
      const matchesTopic = state.topic === 'all' || card.dataset.topics === state.topic;
      const grade = Number(state.grade);
      const matchesGrade =
        state.grade === 'all' ||
        (grade >= Number(card.dataset.gradeMin) && grade <= Number(card.dataset.gradeMax));
      const matchesLevel = state.level === 'all' || card.dataset.level === state.level;
      const matchesFav = !state.fav || favorites.has(card.dataset.slug);
      const show = matchesQuery && matchesTopic && matchesGrade && matchesLevel && matchesFav;
      card.hidden = !show;
      if (show) visible.push(card);
    });

    if (state.sort === 'grade') {
      visible.sort(
        (a, b) =>
          Number(a.dataset.gradeMin) - Number(b.dataset.gradeMin) ||
          Number(a.dataset.order) - Number(b.dataset.order),
      );
    } else if (state.sort === 'minutes') {
      visible.sort(
        (a, b) =>
          Number(a.dataset.minutes) - Number(b.dataset.minutes) ||
          Number(a.dataset.order) - Number(b.dataset.order),
      );
    } else {
      visible.sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
    }
    visible.forEach((card) => grid.append(card));

    if (resultCount) resultCount.textContent = String(visible.length);
    if (emptyState) emptyState.hidden = visible.length > 0;
    resetButtons.forEach((button) => {
      button.hidden = !hasFilters();
    });
    syncControls();
    updateUrl();
  };

  searchInput?.addEventListener('input', () => {
    state.q = searchInput.value;
    apply();
  });

  clearSearch?.addEventListener('click', () => {
    state.q = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    apply();
  });

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.topic = chip.dataset.filterTopic || 'all';
      apply();
    });
  });

  gradeSelect?.addEventListener('change', () => {
    state.grade = gradeSelect.value;
    apply();
  });

  levelSelect?.addEventListener('change', () => {
    state.level = levelSelect.value;
    apply();
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    apply();
  });

  favToggle?.addEventListener('click', () => {
    state.fav = !state.fav;
    apply();
  });

  const reset = () => {
    Object.assign(state, defaults);
    if (searchInput) searchInput.value = '';
    if (gradeSelect) gradeSelect.value = 'all';
    if (levelSelect) levelSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'recommend';
    apply();
  };
  resetButtons.forEach((button) => button.addEventListener('click', reset));

  document.addEventListener('mw:favorites', apply);

  renderContinue();
  apply();
}