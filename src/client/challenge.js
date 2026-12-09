/**
 * Daily challenge page: deterministic daily pick, hint/answer reveals,
 * practice archive, completion tracking and a local streak counter.
 */
import { challenges, getDailyChallenge, formatChineseDate, dateKey } from '../data/challenges.js';
import { toast } from './shared.js';

const STREAK_KEY = 'mw:streak';
const DONE_KEY = 'mw:challenge-done';

const card = document.querySelector('[data-challenge-page]');
const heroDate = document.querySelector('[data-challenge-page-date]');

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* storage can be unavailable in private mode — the page still works */
  }
}

function gradeText(grades) {
  const [min, max] = grades || [];
  if (!min) return '';
  return min === max ? `${min} 年级` : `${min}-${max} 年级`;
}

function calcStreak(days) {
  const set = new Set(days);
  const cursor = new Date();
  // A streak stays alive if the child completed yesterday but hasn't played today yet.
  if (!set.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (set.has(dateKey(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function updateStreakUi() {
  const days = read(STREAK_KEY, []);
  const list = Array.isArray(days) ? days : [];
  document.querySelectorAll('[data-streak-count]').forEach((el) => {
    el.textContent = String(calcStreak(list));
  });
}

function updateDoneUi() {
  const done = read(DONE_KEY, []);
  const list = Array.isArray(done) ? done : [];
  const progress = document.querySelector('[data-challenge-progress]');
  if (progress) {
    progress.textContent = `这个浏览器已完成 ${list.length} / ${challenges.length} 道题`;
  }
  return list;
}

if (card) init();

function init() {
  const tagEl = card.querySelector('[data-challenge-type]');
  const dateEl = card.querySelector('[data-challenge-date]');
  const titleEl = card.querySelector('[data-challenge-title]');
  const questionEl = card.querySelector('[data-challenge-question]');
  const hintBtn = card.querySelector('[data-challenge-hint]');
  const answerBtn = card.querySelector('[data-challenge-answer]');
  const hintBox = card.querySelector('[data-challenge-hint-box]');
  const hintText = hintBox?.querySelector('p');
  const answerBox = card.querySelector('[data-challenge-answer-box]');
  const answerValue = answerBox?.querySelector('b');
  const answerText = answerBox?.querySelector('p:last-child');
  const doneBtn = card.querySelector('[data-challenge-done]');
  const shuffleBtn = card.querySelector('[data-challenge-shuffle]');

  let current = getDailyChallenge();

  const collapse = () => {
    if (hintBox) hintBox.hidden = true;
    if (answerBox) answerBox.hidden = true;
    hintBtn?.setAttribute('aria-expanded', 'false');
    answerBtn?.setAttribute('aria-expanded', 'false');
    if (hintBtn) hintBtn.lastChild.textContent = ' 看提示';
    if (answerBtn) answerBtn.textContent = '揭晓答案与解析';
    if (doneBtn) {
      doneBtn.disabled = false;
      doneBtn.innerHTML = '我做出来了';
    }
  };

  const render = (challenge, { scroll = false } = {}) => {
    current = challenge;
    if (tagEl) tagEl.textContent = `${challenge.type} · ${gradeText(challenge.grades)}`;
    if (dateEl) {
      dateEl.textContent = formatChineseDate();
      dateEl.setAttribute('datetime', dateKey());
    }
    if (titleEl) titleEl.textContent = challenge.title;
    if (questionEl) questionEl.textContent = challenge.question;
    if (hintText) hintText.textContent = challenge.hint;
    if (answerValue) answerValue.textContent = challenge.answer;
    if (answerText) answerText.textContent = challenge.explain;
    collapse();

    const done = updateDoneUi();
    if (doneBtn && done.includes(challenge.id)) {
      doneBtn.disabled = true;
      doneBtn.textContent = '这道题已记录 ✓';
    }

    if (scroll) {
      const top = card.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  hintBtn?.addEventListener('click', () => {
    if (!hintBox) return;
    const show = hintBox.hidden;
    hintBox.hidden = !show;
    hintBtn.setAttribute('aria-expanded', String(show));
    hintBtn.lastChild.textContent = show ? ' 收起提示' : ' 看提示';
  });

  answerBtn?.addEventListener('click', () => {
    if (!answerBox) return;
    const show = answerBox.hidden;
    answerBox.hidden = !show;
    answerBtn.setAttribute('aria-expanded', String(show));
    answerBtn.textContent = show ? '收起答案与解析' : '揭晓答案与解析';
    if (show && hintBox?.hidden) {
      hintBox.hidden = false;
      hintBtn?.setAttribute('aria-expanded', 'true');
      if (hintBtn) hintBtn.lastChild.textContent = ' 收起提示';
    }
  });

  doneBtn?.addEventListener('click', () => {
    if (!current) return;
    const done = read(DONE_KEY, []);
    const list = Array.isArray(done) ? done : [];
    if (!list.includes(current.id)) {
      list.push(current.id);
      write(DONE_KEY, list);
    }

    const today = dateKey();
    const days = read(STREAK_KEY, []);
    const streak = Array.isArray(days) ? days : [];
    if (!streak.includes(today)) {
      streak.push(today);
      write(STREAK_KEY, streak);
    }

    updateStreakUi();
    updateDoneUi();
    doneBtn.disabled = true;
    doneBtn.textContent = '已记录，明天再来 ✓';
    toast('记录成功！今天的思考已经存进小岛。');
  });

  shuffleBtn?.addEventListener('click', () => {
    const pool = challenges.filter((item) => item.id !== current.id);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    render(pick, { scroll: true });
    toast('换了一道题，慢慢想。');
  });

  document.querySelectorAll('[data-challenge-load]').forEach((button) => {
    button.addEventListener('click', () => {
      const challenge = challenges.find((item) => item.id === button.dataset.challengeLoad);
      if (!challenge) return;
      render(challenge, { scroll: true });
      toast(`正在练习：${challenge.title}`);
    });
  });

  document.querySelector('[data-streak-reset]')?.addEventListener('click', () => {
    write(STREAK_KEY, []);
    write(DONE_KEY, []);
    updateStreakUi();
    updateDoneUi();
    if (doneBtn) {
      doneBtn.disabled = false;
      doneBtn.textContent = '我做出来了';
    }
    toast('挑战记录已清空。');
  });

  if (heroDate) {
    heroDate.textContent = formatChineseDate();
    heroDate.setAttribute('datetime', dateKey());
  }
  updateStreakUi();
  render(current);
}