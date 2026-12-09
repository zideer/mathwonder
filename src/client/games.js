/**
 * Five mini-games: number sequences, shape sorting, fraction puzzles,
 * digit memory and logic cases. All state lives in the page (scores reset
 * on refresh) and every control also works with the keyboard.
 */
import { logicCases, fractionLevels, shapeDeck } from '../data/games.js';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ------------------------------------------------------------------- tabs */

function initTabs() {
  const tabs = $$('[data-game-tab]');
  const panels = $$('[data-game-panel]');
  if (!tabs.length) return;

  const activate = (id, { focus = false } = {}) => {
    tabs.forEach((tab) => {
      const on = tab.dataset.gameTab === id;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.gamePanel !== id;
    });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.gameTab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = index;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[nextIndex].dataset.gameTab, { focus: true });
    });
  });

  const fromHash = window.location.hash.replace('#', '');
  const known = tabs.find((tab) => tab.dataset.gameTab === fromHash);
  activate(known ? fromHash : tabs[0].dataset.gameTab);
}

/* -------------------------------------------------------- sequence game */

function initSequenceGame() {
  const panel = $('[data-game-panel="sequence"]');
  if (!panel) return;

  const row = $('[data-seq-row]', panel);
  const options = $('[data-seq-options]', panel);
  const feedback = $('[data-seq-feedback]', panel);
  const nextBtn = $('[data-seq-next]', panel);
  const restartBtn = $('[data-seq-restart]', panel);
  const scoreEl = $('[data-seq-score]', panel);
  const streakEl = $('[data-seq-streak]', panel);

  let score = 0;
  let streak = 0;
  let answerValue = 0;
  let round = null;

  const makeRound = () => {
    const kind = ['add', 'mul', 'square', 'fib'][randomInt(0, 3)];
    let terms;
    let rule;

    if (kind === 'mul') {
      const ratio = randomInt(2, 3);
      const start = randomInt(1, 3);
      terms = Array.from({ length: 6 }, (_, i) => start * ratio ** i);
      rule = `每一项都是前一项的 ${ratio} 倍。`;
    } else if (kind === 'square') {
      const start = randomInt(1, 5);
      terms = Array.from({ length: 6 }, (_, i) => (start + i) ** 2);
      rule = '这些数是连续整数的平方：1×1、2×2、3×3……';
    } else if (kind === 'fib') {
      let a = randomInt(1, 3);
      let b = a + randomInt(1, 3);
      terms = [a, b];
      while (terms.length < 6) terms.push(terms[terms.length - 1] + terms[terms.length - 2]);
      rule = '从第三项起，每一项都等于前两项之和。';
    } else {
      const step = randomInt(3, 9);
      const start = randomInt(1, 6);
      terms = Array.from({ length: 6 }, (_, i) => start + i * step);
      rule = `每一项都比前一项多 ${step}。`;
    }

    answerValue = terms[5];
    const base = Math.max(2, Math.round(answerValue / 9));
    const offsets = shuffle([base, -base, base * 2, -base * 2, 1, -1, base + 1]);
    const values = new Set([answerValue]);
    for (const offset of offsets) {
      if (values.size >= 4) break;
      const candidate = answerValue + offset;
      if (candidate > 0) values.add(candidate);
    }
    let extra = 1;
    while (values.size < 4) {
      values.add(answerValue + base * 3 + extra);
      extra += 1;
    }

    round = { terms: terms.slice(0, 5), answer: answerValue, rule };

    row.innerHTML = '';
    round.terms.forEach((value) => {
      const tile = document.createElement('span');
      tile.className = 'seq-tile';
      tile.textContent = String(value);
      row.append(tile);
    });
    const unknown = document.createElement('span');
    unknown.className = 'seq-tile seq-tile--unknown';
    unknown.textContent = '?';
    row.append(unknown);

    options.innerHTML = '';
    shuffle([...values]).forEach((value) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'seq-option';
      button.textContent = String(value);
      button.dataset.value = String(value);
      button.addEventListener('click', () => choose(button, value));
      options.append(button);
    });

    feedback.textContent = '';
    feedback.className = 'game-feedback';
    nextBtn.hidden = true;
    options.dataset.locked = 'false';
  };

  const choose = (button, value) => {
    if (options.dataset.locked === 'true') return;
    options.dataset.locked = 'true';
    $$('.seq-option', options).forEach((option) => {
      option.disabled = true;
      if (Number(option.dataset.value) === answerValue) option.classList.add('is-correct');
    });

    if (value === answerValue) {
      button.classList.add('is-correct');
      score += 1;
      streak += 1;
      feedback.className = 'game-feedback is-good';
      feedback.textContent = `答对了！${round.rule}所以下一个是 ${answerValue}。`;
    } else {
      button.classList.add('is-wrong');
      streak = 0;
      feedback.className = 'game-feedback is-bad';
      feedback.textContent = `差一点。${round.rule}所以正确答案是 ${answerValue}。`;
    }
    scoreEl.textContent = String(score);
    streakEl.textContent = String(streak);
    nextBtn.hidden = false;
  };

  nextBtn?.addEventListener('click', makeRound);
  restartBtn?.addEventListener('click', () => {
    score = 0;
    streak = 0;
    scoreEl.textContent = '0';
    streakEl.textContent = '0';
    makeRound();
  });

  makeRound();
}

/* ----------------------------------------------------------- shape game */

function shapeSvg(shape) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 64 64');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const el = document.createElementNS('http://www.w3.org/2000/svg', shape.el);
  if (shape.el === 'circle') {
    el.setAttribute('cx', String(shape.cx));
    el.setAttribute('cy', String(shape.cy));
    el.setAttribute('r', String(shape.r));
  } else {
    el.setAttribute('d', shape.d);
  }
  el.setAttribute('fill', '#E9762F');
  svg.append(el);
  return svg;
}

function initShapeGame() {
  const panel = $('[data-game-panel="shapes"]');
  if (!panel) return;

  const tray = $('[data-shape-tray]', panel);
  const status = $('[data-shape-status]', panel);
  const doneEl = $('[data-shape-done]', panel);
  const missEl = $('[data-shape-miss]', panel);
  const restart = $('[data-shape-restart]', panel);
  const kinds = ['circle', 'triangle', 'quad'];
  const labels = { circle: '圆形', triangle: '三角形', quad: '四边形' };

  let selected = null;
  let done = 0;
  let misses = 0;

  const buckets = {};
  kinds.forEach((kind) => {
    buckets[kind] = {
      wrap: panel.querySelector(`[data-shape-bucket-wrap="${kind}"]`),
      items: panel.querySelector(`[data-bucket-items="${kind}"]`),
      count: panel.querySelector(`[data-shape-bucket-wrap="${kind}"] [data-bucket-count]`),
    };
  });

  const updateHud = () => {
    if (doneEl) doneEl.textContent = String(done);
    if (missEl) missEl.textContent = String(misses);
    kinds.forEach((kind) => {
      if (buckets[kind].count) buckets[kind].count.textContent = String(buckets[kind].items.children.length);
    });
  };

  const select = (token) => {
    if (token.disabled) return;
    selected = token;
    $$('.shape-token', tray).forEach((item) => item.classList.toggle('is-selected', item === token));
    kinds.forEach((kind) => buckets[kind].wrap.classList.add('is-target'));
    status.textContent = `已选中：${token.dataset.name}。它应该去哪个盒子？`;
  };

  const build = () => {
    tray.innerHTML = '';
    kinds.forEach((kind) => {
      buckets[kind].items.innerHTML = '';
      buckets[kind].wrap.classList.remove('is-target');
    });
    selected = null;
    done = 0;
    misses = 0;

    const deck = kinds.flatMap((kind) => shuffle(shapeDeck.filter((item) => item.kind === kind)).slice(0, 2));
    shuffle(deck).forEach((shape) => {
      const token = document.createElement('button');
      token.type = 'button';
      token.className = 'shape-token';
      token.dataset.kind = shape.kind;
      token.dataset.name = shape.name;
      token.setAttribute('aria-label', `图形：${shape.name}`);
      token.append(shapeSvg(shape.shape));
      token.addEventListener('click', () => select(token));
      tray.append(token);
    });

    status.textContent = '先选一个图形。';
    updateHud();
  };

  kinds.forEach((kind) => {
    panel.querySelector(`[data-shape-bucket="${kind}"]`)?.addEventListener('click', () => {
      if (!selected) {
        status.textContent = '先点一个图形，再点它要去的盒子。';
        return;
      }
      const token = selected;
      if (token.dataset.kind === kind) {
        token.classList.remove('is-selected');
        token.classList.add('is-done');
        token.disabled = true;
        buckets[kind].items.append(token);
        selected = null;
        done += 1;
        kinds.forEach((key) => buckets[key].wrap.classList.remove('is-target'));
        status.textContent =
          done === 6
            ? `全部分类完成！一共答错 ${misses} 次。再换一组图形试试？`
            : `放对了！${token.dataset.name} 已经回到自己的盒子。`;
        updateHud();
      } else {
        misses += 1;
        token.classList.add('is-shaking');
        window.setTimeout(() => token.classList.remove('is-shaking'), 450);
        status.textContent = `再想想：这个图形真的是${labels[kind]}吗？数一数它的边。`;
        updateHud();
      }
    });
  });

  restart?.addEventListener('click', build);
  build();
}

/* -------------------------------------------------------- fraction game */

function initFractionGame() {
  const panel = $('[data-game-panel="fraction"]');
  if (!panel) return;

  const targetPie = $('[data-target-pie]', panel);
  const targetText = $('[data-fraction-target-text]', panel);
  const targetHud = $('[data-fraction-target]', panel);
  const bar = $('[data-fraction-pieces]', panel);
  const readout = $('[data-fraction-readout]', panel);
  const feedback = $('[data-fraction-feedback]', panel);
  const checkBtn = $('[data-fraction-check]', panel);
  const resetBtn = $('[data-fraction-reset]', panel);
  const nextBtn = $('[data-fraction-next]', panel);
  const scoreEl = $('[data-fraction-score]', panel);

  let levelIndex = 0;
  let score = 0;
  let filled = new Set();
  let locked = false;
  let target = fractionLevels[0];

  const updateReadout = () => {
    readout.textContent = `已经涂了 ${filled.size} 块，共 ${target.den} 块。`;
  };

  const paint = () => {
    const { num, den } = target;
    targetText.textContent = `${num}/${den}`;
    if (targetHud) targetHud.textContent = `${num}/${den}`;
    targetPie?.style.setProperty('--fill', `${(num / den) * 100}%`);
    filled = new Set();
    locked = false;
    bar.innerHTML = '';
    for (let i = 0; i < den; i += 1) {
      const piece = document.createElement('button');
      piece.type = 'button';
      piece.className = 'fraction-piece';
      piece.setAttribute('aria-label', `第 ${i + 1} 块，涂色`);
      piece.addEventListener('click', () => {
        if (locked) return;
        if (filled.has(i)) filled.delete(i);
        else filled.add(i);
        piece.classList.toggle('is-filled', filled.has(i));
        piece.setAttribute('aria-pressed', String(filled.has(i)));
        feedback.textContent = '';
        feedback.className = 'game-feedback';
        updateReadout();
      });
      bar.append(piece);
    }
    feedback.textContent = '';
    feedback.className = 'game-feedback';
    nextBtn.hidden = true;
    updateReadout();
  };

  const setLevel = (index) => {
    levelIndex = index;
    target = fractionLevels[levelIndex % fractionLevels.length];
    paint();
  };

  checkBtn?.addEventListener('click', () => {
    if (locked) return;
    if (filled.size === target.num) {
      locked = true;
      score += 1;
      scoreEl.textContent = String(score);
      feedback.className = 'game-feedback is-good';
      feedback.textContent = `拼对了！${target.num}/${target.den} 就是把整体平均分成 ${target.den} 份，取其中 ${target.num} 份。`;
      nextBtn.hidden = false;
    } else {
      feedback.className = 'game-feedback is-bad';
      feedback.textContent = `目标 ${target.num}/${target.den}，现在涂了 ${filled.size} 块，再数一数。`;
    }
  });

  resetBtn?.addEventListener('click', () => {
    if (locked) return;
    paint();
  });

  nextBtn?.addEventListener('click', () => setLevel(levelIndex + 1));

  setLevel(0);
}

/* ---------------------------------------------------------- memory game */

function initMemoryGame() {
  const panel = $('[data-game-panel="memory"]');
  if (!panel) return;

  const display = $('[data-memory-display]', panel);
  const input = $('[data-memory-input]', panel);
  const startBtn = $('[data-memory-start]', panel);
  const submitBtn = $('[data-memory-submit]', panel);
  const feedback = $('[data-memory-feedback]', panel);
  const bestEl = $('[data-memory-best]', panel);
  const scoreEl = $('[data-memory-score]', panel);

  let length = 3;
  let digits = '';
  let score = 0;
  let best = 0;
  let timer = 0;
  let showing = false;

  const updateHud = () => {
    if (bestEl) bestEl.textContent = String(best);
    if (scoreEl) scoreEl.textContent = String(score);
  };

  const finishShowing = () => {
    showing = false;
    display.classList.remove('is-showing');
    display.classList.add('is-countdown');
    display.textContent = '时间到！把你记住的数字写下来。';
    input.disabled = false;
    submitBtn.disabled = false;
    startBtn.disabled = false;
    startBtn.textContent = '重新出题';
    input.focus();
  };

  const begin = () => {
    if (showing) return;
    window.clearTimeout(timer);
    digits = Array.from({ length }, () => String(randomInt(0, 9))).join('');
    if (digits.startsWith('0')) digits = `1${digits.slice(1)}`;
    showing = true;
    input.value = '';
    input.disabled = true;
    submitBtn.disabled = true;
    startBtn.disabled = true;
    feedback.textContent = '';
    feedback.className = 'game-feedback';
    display.className = 'memory-display is-showing';
    display.textContent = digits;
    timer = window.setTimeout(finishShowing, 650 + length * 380);
  };

  const submit = () => {
    if (input.disabled) return;
    const value = input.value.replace(/\D/g, '');
    if (!value) {
      feedback.className = 'game-feedback is-bad';
      feedback.textContent = '先写下你记住的数字，再提交。';
      return;
    }
    input.disabled = true;
    submitBtn.disabled = true;
    display.classList.remove('is-countdown');
    if (value === digits) {
      score += 1;
      best = Math.max(best, digits.length);
      feedback.className = 'game-feedback is-good';
      feedback.textContent = `完全正确！${digits.length} 位数字都记住了。下一轮多一位。`;
      display.textContent = '太棒了！';
      length += 1;
      startBtn.textContent = '再来一位';
    } else {
      feedback.className = 'game-feedback is-bad';
      feedback.textContent = `再看一眼：刚才的数字是 ${digits}。记住它，再挑战一次。`;
      display.textContent = '别灰心，再来一次。';
      startBtn.textContent = '重新挑战';
    }
    updateHud();
    startBtn.disabled = false;
  };

  startBtn?.addEventListener('click', begin);
  submitBtn?.addEventListener('click', submit);
  input?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    }
  });

  updateHud();
}

/* ----------------------------------------------------------- logic game */

function initLogicGame() {
  const panel = $('[data-game-panel="logic"]');
  if (!panel) return;

  const caseEl = $('[data-logic-case]', panel);
  const questionEl = $('[data-logic-question]', panel);
  const cluesEl = $('[data-logic-clues]', panel);
  const optionsEl = $('[data-logic-options]', panel);
  const feedback = $('[data-logic-feedback]', panel);
  const nextBtn = $('[data-logic-next]', panel);
  const restartBtn = $('[data-logic-restart]', panel);
  const scoreEl = $('[data-logic-score]', panel);
  const indexEl = $('[data-logic-index]', panel);

  let index = 0;
  let score = 0;
  let solved = false;

  const updateHud = () => {
    if (scoreEl) scoreEl.textContent = String(score);
    if (indexEl) indexEl.textContent = String(index + 1);
  };

  const render = () => {
    const item = logicCases[index];
    solved = false;
    caseEl.textContent = `第 ${index + 1} 案 · ${item.title}　${item.scene}`;
    questionEl.textContent = item.question;
    cluesEl.innerHTML = '';
    item.clues.forEach((clue) => {
      const li = document.createElement('li');
      li.textContent = clue;
      cluesEl.append(li);
    });

    optionsEl.innerHTML = '';
    item.options.forEach((option, optionIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'logic-option';
      button.textContent = option;
      button.addEventListener('click', () => {
        if (solved || button.disabled) return;
        if (optionIndex === item.answer) {
          solved = true;
          score += 1;
          button.classList.add('is-correct');
          $$('.logic-option', optionsEl).forEach((el) => {
            el.disabled = true;
          });
          feedback.className = 'game-feedback is-good';
          feedback.textContent = `判断正确！${item.explain}${
            index + 1 === logicCases.length ? '　四个案件全部完成，你就是小岛上的逻辑侦探。' : ''
          }`;
          updateHud();
          if (index + 1 < logicCases.length) nextBtn.hidden = false;
        } else {
          button.classList.add('is-wrong');
          button.disabled = true;
          feedback.className = 'game-feedback is-bad';
          feedback.textContent = '这条线索和答案对不上。把题目再读一遍，特别注意“只有”“最”这样的词。';
        }
      });
      optionsEl.append(button);
    });

    feedback.textContent = '';
    feedback.className = 'game-feedback';
    nextBtn.hidden = true;
    updateHud();
  };

  nextBtn?.addEventListener('click', () => {
    if (index + 1 >= logicCases.length) return;
    index += 1;
    render();
  });

  restartBtn?.addEventListener('click', () => {
    index = 0;
    score = 0;
    render();
  });

  render();
}

initTabs();
initSequenceGame();
initShapeGame();
initFractionGame();
initMemoryGame();
initLogicGame();