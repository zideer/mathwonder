/**
 * The four interactive experiments: fraction bars, area vs perimeter,
 * coin tossing and sequence growth.
 */

/* --------------------------------------------------------------- fractions */

function initFractionLab() {
  const lab = document.querySelector('[data-fraction-lab]');
  if (!lab) return;

  const units = ['a', 'b'].map((key) => {
    const root = lab.querySelector(`[data-fraction="${key}"]`);
    if (!root) return null;
    return {
      root,
      den: root.querySelector('[data-fraction-den]'),
      num: root.querySelector('[data-fraction-num]'),
      denLabel: root.querySelector('[data-den-label]'),
      numLabel: root.querySelector('[data-num-label]'),
      bar: root.querySelector('[data-fraction-bar]'),
      output: root.querySelector('[data-fraction-value]'),
    };
  }).filter(Boolean);

  const result = lab.querySelector('[data-fraction-result]');
  const swap = lab.querySelector('[data-fraction-swap]');

  const valueOf = (unit) => [Number(unit.num.value), Number(unit.den.value)];

  const paintUnit = (unit) => {
    const den = Math.max(2, Number(unit.den.value));
    const num = Math.min(Number(unit.num.value), den);
    unit.den.value = String(den);
    unit.num.max = String(den);
    unit.num.value = String(num);
    if (unit.denLabel) unit.denLabel.textContent = String(den);
    if (unit.numLabel) unit.numLabel.textContent = String(num);
    if (unit.output) unit.output.textContent = `${num}/${den}`;

    if (unit.bar) {
      unit.bar.innerHTML = '';
      for (let i = 0; i < den; i += 1) {
        const cell = document.createElement('span');
        if (i < num) cell.className = 'is-filled';
        unit.bar.append(cell);
      }
      unit.bar.setAttribute('aria-label', `涂了 ${num} 份，一共分成 ${den} 份`);
    }
  };

  const paintResult = () => {
    const [n1, d1] = valueOf(units[0]);
    const [n2, d2] = valueOf(units[1]);
    const left = n1 * d2;
    const right = n2 * d1;
    const relation = left === right ? '=' : left > right ? '>' : '<';
    const common = d1 * d2;
    const a = `${n1 * d2}/${common}`;
    const b = `${n2 * d1}/${common}`;
    const verdict =
      relation === '='
        ? '两条分数条一样大。'
        : relation === '>'
          ? '第一条分数条更大。'
          : '第二条分数条更大。';
    if (result) {
      result.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = `${n1}/${d1} ${relation} ${n2}/${d2}`;
      const detail = document.createElement('span');
      detail.textContent = `　通分：${a} ${relation} ${b}。${verdict}`;
      result.append(strong, detail);
    }
  };

  const update = () => {
    units.forEach(paintUnit);
    paintResult();
  };

  units.forEach((unit) => {
    unit.den?.addEventListener('input', update);
    unit.num?.addEventListener('input', update);
  });

  swap?.addEventListener('click', () => {
    const first = valueOf(units[0]);
    const second = valueOf(units[1]);
    units[0].num.value = String(second[0]);
    units[0].den.value = String(second[1]);
    units[1].num.value = String(first[0]);
    units[1].den.value = String(first[1]);
    update();
  });

  update();
}

/* ------------------------------------------------------------- area & perimeter */

function initAreaLab() {
  const lab = document.querySelector('[data-area-lab]');
  if (!lab) return;

  const widthInput = lab.querySelector('[data-area-w]');
  const heightInput = lab.querySelector('[data-area-h]');
  const canvas = lab.querySelector('[data-area-canvas]');
  const widthLabel = lab.querySelector('[data-area-w-label]');
  const heightLabel = lab.querySelector('[data-area-h-label]');
  const areaOut = lab.querySelector('[data-area-value]');
  const perimeterOut = lab.querySelector('[data-area-perimeter]');
  const diffOut = lab.querySelector('[data-area-diff]');
  const result = lab.querySelector('[data-area-result]');
  if (!widthInput || !heightInput || !canvas) return;

  const paint = () => {
    const w = Math.max(1, Number(widthInput.value));
    const h = Math.max(1, Number(heightInput.value));
    const area = w * h;
    const perimeter = 2 * (w + h);
    const diff = Math.abs(w - h);

    canvas.style.gridTemplateColumns = `repeat(${w}, 1fr)`;
    canvas.style.aspectRatio = `${w} / ${h}`;
    canvas.innerHTML = '';
    for (let i = 0; i < area; i += 1) canvas.append(document.createElement('i'));

    if (widthLabel) widthLabel.textContent = String(w);
    if (heightLabel) heightLabel.textContent = String(h);
    if (areaOut) areaOut.textContent = String(area);
    if (perimeterOut) perimeterOut.textContent = String(perimeter);
    if (diffOut) diffOut.textContent = String(diff);

    if (result) {
      result.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = `${w} × ${h} = ${area}`;
      const text = document.createElement('span');
      text.textContent =
        diff === 0
          ? `　这是正方形，面积 ${area} 格，周长 ${perimeter} 格。在周长不变的长方形里，它的面积最大。`
          : `　面积 ${area} 格，周长 ${perimeter} 格，长和宽相差 ${diff} 格。试着让长和宽靠近，看看面积怎样变化。`;
      result.append(strong, text);
    }
  };

  widthInput.addEventListener('input', paint);
  heightInput.addEventListener('input', paint);
  paint();
}

/* ------------------------------------------------------------- probability */

function initProbabilityLab() {
  const lab = document.querySelector('[data-probability-lab]');
  if (!lab) return;

  const coin = lab.querySelector('[data-coin]');
  const totalOut = lab.querySelector('[data-coin-total]');
  const headsOut = lab.querySelector('[data-coin-heads]');
  const rateOut = lab.querySelector('[data-coin-rate]');
  const headsBar = lab.querySelector('[data-coin-heads-bar]');
  const tailsBar = lab.querySelector('[data-coin-tails-bar]');
  const headsPct = lab.querySelector('[data-coin-heads-pct]');
  const tailsPct = lab.querySelector('[data-coin-tails-pct]');
  const history = lab.querySelector('[data-coin-history]');
  const resetBtn = lab.querySelector('[data-coin-reset]');

  const state = { total: 0, heads: 0, recent: [] };

  const paint = () => {
    const tails = state.total - state.heads;
    const headRate = state.total ? (state.heads / state.total) * 100 : 0;
    const tailRate = state.total ? (tails / state.total) * 100 : 0;

    if (totalOut) totalOut.textContent = String(state.total);
    if (headsOut) headsOut.textContent = String(state.heads);
    if (rateOut) rateOut.textContent = state.total ? `${headRate.toFixed(1)}%` : '—';
    if (headsBar) headsBar.style.width = `${headRate}%`;
    if (tailsBar) tailsBar.style.width = `${tailRate}%`;
    if (headsPct) headsPct.textContent = state.total ? `${Math.round(headRate)}%` : '0%';
    if (tailsPct) tailsPct.textContent = state.total ? `${Math.round(tailRate)}%` : '0%';

    if (history) {
      history.innerHTML = '';
      state.recent.slice(-20).forEach((isHead) => {
        const dot = document.createElement('i');
        dot.textContent = isHead ? '正' : '反';
        if (!isHead) dot.className = 'is-tail';
        history.append(dot);
      });
    }
  };

  const flip = (times) => {
    let lastHead = null;
    for (let i = 0; i < times; i += 1) {
      lastHead = Math.random() < 0.5;
      if (lastHead) state.heads += 1;
      state.total += 1;
      state.recent.push(lastHead);
      if (state.recent.length > 20) state.recent.shift();
    }
    if (coin && lastHead !== null) {
      coin.classList.remove('is-back');
      // Force a reflow so repeated flips still animate.
      void coin.offsetWidth;
      coin.classList.toggle('is-back', !lastHead);
    }
    paint();
  };

  lab.querySelectorAll('[data-coin-flip]').forEach((button) => {
    button.addEventListener('click', () => {
      const times = Number(button.dataset.coinFlip) || 1;
      flip(times);
    });
  });

  resetBtn?.addEventListener('click', () => {
    state.total = 0;
    state.heads = 0;
    state.recent = [];
    coin?.classList.remove('is-back');
    paint();
  });

  paint();
}

/* ---------------------------------------------------------------- sequence */

function buildSequence(type, count) {
  const terms = [];
  if (type === 'geometric') {
    for (let i = 0; i < count; i += 1) terms.push(2 ** i);
  } else if (type === 'square') {
    for (let i = 1; i <= count; i += 1) terms.push(i * i);
  } else if (type === 'fibonacci') {
    let a = 1;
    let b = 1;
    for (let i = 0; i < count; i += 1) {
      terms.push(a);
      const next = a + b;
      a = b;
      b = next;
    }
  } else {
    for (let i = 0; i < count; i += 1) terms.push(1 + i * 3);
  }
  return terms;
}

const sequenceCopy = {
  arithmetic: {
    rule: '从 1 开始，每一项都比前一项多 3。',
    formula: '第 n 项 = 1 + (n − 1) × 3',
  },
  geometric: {
    rule: '从 1 开始，每一项都是前一项的 2 倍。',
    formula: '第 n 项 = 2 的 (n − 1) 次方',
  },
  square: {
    rule: '第 n 项就是 n × n，也就是摆一个 n 行 n 列的正方形。',
    formula: '1, 4, 9, 16, 25 …',
  },
  fibonacci: {
    rule: '前两项都是 1，从第三项起，每一项等于前两项之和。',
    formula: '1, 1, 2, 3, 5, 8, 13 …',
  },
};

function initSequenceLab() {
  const lab = document.querySelector('[data-sequence-lab]');
  if (!lab) return;

  const typeSelect = lab.querySelector('[data-seq-type]');
  const nInput = lab.querySelector('[data-seq-n]');
  const nLabel = lab.querySelector('[data-seq-n-label]');
  const chips = lab.querySelector('[data-seq-chips]');
  const visual = lab.querySelector('[data-seq-visual]');
  const rule = lab.querySelector('[data-seq-rule]');
  if (!typeSelect || !nInput || !chips || !visual) return;

  const paint = () => {
    const type = typeSelect.value;
    const count = Math.max(4, Number(nInput.value));
    const terms = buildSequence(type, count);
    if (nLabel) nLabel.textContent = String(count);

    chips.innerHTML = '';
    terms.forEach((value, index) => {
      const chip = document.createElement('span');
      chip.textContent = String(value);
      if (index === terms.length - 1) chip.className = 'is-next';
      chips.append(chip);
    });

    const max = Math.max(...terms);
    visual.innerHTML = '';
    terms.forEach((value) => {
      const bar = document.createElement('i');
      bar.style.height = `${Math.max(8, (value / max) * 100)}%`;
      visual.append(bar);
    });

    if (rule) {
      const copy = sequenceCopy[type] || sequenceCopy.arithmetic;
      rule.innerHTML = '';
      const text = document.createElement('span');
      text.textContent = `${copy.rule}　`;
      const formula = document.createElement('strong');
      formula.textContent = copy.formula;
      rule.append(text, formula);
    }
  };

  typeSelect.addEventListener('change', paint);
  nInput.addEventListener('input', paint);
  paint();
}

initFractionLab();
initAreaLab();
initProbabilityLab();
initSequenceLab();