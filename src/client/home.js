/**
 * Home page interactions: today's challenge preview and the live area mini-lab.
 */
import { getDailyChallenge, formatChineseDate } from '../data/challenges.js';

function initChallenge() {
  const card = document.querySelector('[data-home-challenge]');
  if (!card) return;

  const challenge = getDailyChallenge();
  const dateEl = card.querySelector('[data-challenge-date]');
  const titleEl = card.querySelector('[data-challenge-title]');
  const questionEl = card.querySelector('[data-challenge-question]');
  const hintBtn = card.querySelector('[data-challenge-hint]');
  const answerBtn = card.querySelector('[data-challenge-answer]');
  const hintBox = card.querySelector('[data-challenge-hint-box]');
  const answerBox = card.querySelector('[data-challenge-answer-box]');

  if (dateEl) dateEl.textContent = formatChineseDate();
  if (titleEl) titleEl.textContent = challenge.title;
  if (questionEl) questionEl.textContent = challenge.question;

  if (hintBox) {
    hintBox.innerHTML = '';
    const label = document.createElement('strong');
    label.textContent = '一点点提示';
    const text = document.createElement('p');
    text.textContent = challenge.hint;
    hintBox.append(label, text);
  }

  if (answerBox) {
    answerBox.innerHTML = '';
    const answer = document.createElement('p');
    answer.className = 'challenge-reveal__answer';
    const tag = document.createElement('span');
    tag.textContent = '答案';
    const value = document.createElement('b');
    value.textContent = challenge.answer;
    answer.append(tag, value);
    const label = document.createElement('strong');
    label.textContent = '解析';
    const explain = document.createElement('p');
    explain.textContent = challenge.explain;
    answerBox.append(answer, label, explain);
  }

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
    answerBtn.textContent = show ? '收起答案' : '揭晓答案';
    if (show && hintBox && hintBox.hidden) {
      hintBox.hidden = false;
      hintBtn?.setAttribute('aria-expanded', 'true');
    }
  });
}

function initAreaLab() {
  const grid = document.querySelector('[data-home-area-grid]');
  const widthInput = document.querySelector('[data-home-area-w]');
  const heightInput = document.querySelector('[data-home-area-h]');
  if (!grid || !widthInput || !heightInput) return;

  const widthLabel = document.querySelector('[data-home-area-w-label]');
  const heightLabel = document.querySelector('[data-home-area-h-label]');
  const areaOut = document.querySelector('[data-home-area-area]');
  const perimeterOut = document.querySelector('[data-home-area-perimeter]');

  const paint = () => {
    const w = Number(widthInput.value);
    const h = Number(heightInput.value);
    grid.style.gridTemplateColumns = `repeat(${w}, 1fr)`;
    grid.innerHTML = '';
    for (let i = 0; i < w * h; i += 1) grid.append(document.createElement('i'));
    if (widthLabel) widthLabel.textContent = String(w);
    if (heightLabel) heightLabel.textContent = String(h);
    if (areaOut) areaOut.textContent = String(w * h);
    if (perimeterOut) perimeterOut.textContent = String(2 * (w + h));
  };

  widthInput.addEventListener('input', paint);
  heightInput.addEventListener('input', paint);
  paint();
}

initChallenge();
initAreaLab();