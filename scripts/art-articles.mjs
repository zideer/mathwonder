import {
  palettes, svgDoc, baseDefs, backdrop, island, star, mathGlyph, tree, bush, flower, kid, owl,
  magnifier, numberTile, fractionPie, fractionBar, coin, coinStack, balance, clock, calendar,
  book, flask, gear, dice, cube, puzzle, speechBubble, footprints, arrowCurve, maze, bulb,
  butterfly, spiral, rabbit, snail, sunflower, trophy, lock, key, basket, pot, piggy, ruler,
  protractor, matchstick, matchEquation, balloon, flag, abacus, pyramid, cat, robot, floatingRock,
  cloud, lightRays, label,
} from './art-library.mjs';

const P = palettes;

function card(palette, { back = '', front = '', decor = '', islandY = 548, rx = 350 } = {}) {
  const w = 960;
  const h = 720;
  const defs = baseDefs(palette);
  return svgDoc(w, h, [
    backdrop(palette, w, h),
    back,
    island(480, islandY, rx, palette),
    decor,
    front,
  ].join(''), defs);
}

function bits(p, tone = 'butter') {
  return `${star(120, 210, 9, p[tone] ?? p.butter, 0.8)}
    ${star(848, 250, 8, p.accent, 0.55)}
    ${star(716, 140, 6, p.lavender, 0.75)}
    ${mathGlyph(160, 430, '+', 30, p.ink, 0.11, -12)}
    ${mathGlyph(812, 446, '×', 30, p.ink, 0.11, 10)}`;
}

function greenBits(p) {
  return `${flower(150, 602, 1.05, p.accent)}
    ${flower(834, 606, 0.9, p.butter)}
    ${bush(208, 610, 0.5, p.mint)}
    ${bush(786, 606, 0.46, p.mint)}`;
}

function snowflake(x, y, s = 1, color = '#FFFDF6') {
  let arms = '';
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3;
    const x2 = Math.cos(a) * 46;
    const y2 = Math.sin(a) * 46;
    arms += `<path d="M0 0 L${x2} ${y2}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
      <path d="M${x2 * 0.55} ${y2 * 0.55} L${x2 * 0.72 + Math.cos(a + 1) * 14} ${y2 * 0.72 + Math.sin(a + 1) * 14}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
      <path d="M${x2 * 0.55} ${y2 * 0.55} L${x2 * 0.72 + Math.cos(a - 1) * 14} ${y2 * 0.72 + Math.sin(a - 1) * 14}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s})">${arms}</g>`;
}

function eye(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-110 0 C-60 -76 60 -76 110 0 C60 76 -60 76 -110 0Z" fill="#FFFDF6"/>
    <path d="M-110 0 C-60 -76 60 -76 110 0" fill="none" stroke="#22314B" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="42" fill="#3E9BD6"/>
    <circle cx="0" cy="0" r="22" fill="#22314B"/>
    <circle cx="-12" cy="-12" r="7" fill="#FFFDF6"/>
    <path d="M-74 -44 L-92 -62 M-32 -60 L-40 -82 M32 -60 L40 -82 M74 -44 L92 -62" stroke="#22314B" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function domino(x, y, s = 1, rot = 0, up = 2, down = 3) {
  const dot = (cx, cy, on) => (on ? `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#22314B"/>` : '');
  const upDots = { 1: [[0, 0]], 2: [[-11, -11], [11, 11]], 3: [[-12, -12], [0, 0], [12, 12]] };
  const downDots = { 1: [[0, 0]], 2: [[-11, -11], [11, 11]], 3: [[-12, -12], [0, 0], [12, 12]], 4: [[-11, -11], [11, -11], [-11, 11], [11, 11]] };
  const draw = (arr, oy) => arr.map(([dx, dy]) => dot(dx, dy + oy)).join('');
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <rect x="-26" y="-46" width="52" height="92" rx="12" fill="#FFFDF6" stroke="#DDE7F0" stroke-width="3"/>
    <path d="M-20 0 H20" stroke="#DDE7F0" stroke-width="3"/>
    ${draw(upDots[up] ?? upDots[2], -22)}
    ${draw(downDots[down] ?? downDots[3], 22)}
  </g>`;
}

function scroll(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-64" y="-46" width="128" height="92" rx="10" fill="#FFF4D6"/>
    <rect x="-74" y="-56" width="24" height="112" rx="12" fill="#F2D49B"/>
    <rect x="50" y="-56" width="24" height="112" rx="12" fill="#F2D49B"/>
    ${[-24, -6, 12, 30].map((dy) => `<path d="M-46 ${dy} H38" stroke="#D9B98C" stroke-width="4" stroke-linecap="round"/>`).join('')}
  </g>`;
}

function target(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="0" r="46" fill="#FFFDF6"/>
    <circle cx="0" cy="0" r="34" fill="#F2853C"/>
    <circle cx="0" cy="0" r="22" fill="#FFFDF6"/>
    <circle cx="0" cy="0" r="11" fill="#E2643B"/>
    <path d="M8 8 L48 48" stroke="#22314B" stroke-width="6" stroke-linecap="round"/>
    <path d="M38 34 L52 48 L56 32Z" fill="#3E9BD6"/>
  </g>`;
}

function whisk(x, y, s = 1) {
  let loops = '';
  for (let i = 0; i < 4; i += 1) {
    loops += `<ellipse cx="0" cy="${-6 + i * 2}" rx="${16 - i * 2}" ry="${36 - i * 3}" fill="none" stroke="#B9C6D6" stroke-width="3" transform="rotate(${i * 24})"/>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s})">${loops}<rect x="-7" y="24" width="14" height="44" rx="7" fill="#E8B06A"/></g>`;
}

function cup(x, y, s = 1, color = '#9AD9C5') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-30 -34 L30 -34 L24 40 L-24 40Z" fill="${color}" opacity=".9"/>
    <path d="M-30 -34 L30 -34 L24 40 L-24 40Z" fill="none" stroke="#FFFDF6" stroke-width="4"/>
    <path d="M-20 4 H20" stroke="#FFFDF6" stroke-width="4" opacity=".7"/>
    <path d="M-16 -18 H16" stroke="#FFFDF6" stroke-width="4" opacity=".7"/>
    <path d="M-8 -18 V4" stroke="#FFFDF6" stroke-width="4" opacity=".5"/>
    <rect x="-34" y="40" width="68" height="10" rx="5" fill="#FFF8E8"/>
  </g>`;
}

function recipeCard(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) rotate(-6) scale(${s})" filter="url(#soft)">
    <rect x="-46" y="-58" width="92" height="116" rx="10" fill="#FFFDF6"/>
    <circle cx="-24" cy="-34" r="6" fill="#F2853C"/>
    <circle cx="8" cy="-34" r="6" fill="#3FA983"/>
    <circle cx="28" cy="-34" r="6" fill="#F8CE6B"/>
    ${[-10, 6, 22, 38].map((dy) => `<path d="M-30 ${dy} H30" stroke="#DDE7F0" stroke-width="5" stroke-linecap="round"/>`).join('')}
  </g>`;
}

function netCube(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <g fill="#FFF8E8" stroke="#C4B0E8" stroke-width="3">
      <rect x="-27" y="-81" width="54" height="54" rx="4"/>
      <rect x="-81" y="-27" width="54" height="54" rx="4"/>
      <rect x="-27" y="-27" width="54" height="54" rx="4"/>
      <rect x="27" y="-27" width="54" height="54" rx="4"/>
      <rect x="81" y="-27" width="54" height="54" rx="4"/>
      <rect x="-27" y="27" width="54" height="54" rx="4"/>
    </g>
    <path d="M-27 -27 L27 -27 M-27 27 L27 27" stroke="#F2853C" stroke-width="2" stroke-dasharray="6 5"/>
  </g>`;
}

function apple(x, y, r = 14, color = '#E2643B') {
  return `<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="${r}" fill="${color}"/><path d="M0 ${-r} C-2 ${-r - 10} 6 ${-r - 12} 8 ${-r - 4}" stroke="#4FA97D" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.25}" fill="#fff" opacity=".35"/></g>`;
}

export const articleScenes = {
  'article-number-patterns': () => {
    const p = P.orange;
    const steps = [
      { x: 660, y: 520, h: 36, d: '1', c: '#F8CE6B' },
      { x: 560, y: 486, h: 62, d: '3', c: '#F2853C' },
      { x: 460, y: 444, h: 96, d: '6', c: '#3FA983' },
      { x: 360, y: 392, h: 140, d: '10', c: '#3E9BD6' },
    ];
    return card(p, {
      back: `${footprints(250, 300, 1.1, p.earth2, -26)}${footprints(330, 350, 1, p.earth2, -22)}${bits(p)}`,
      front: `
        ${steps.map((s) => `<g><rect x="${s.x - 36}" y="${s.y}" width="72" height="${s.h}" rx="18" fill="${s.c}" opacity=".9"/><rect x="${s.x - 36}" y="${s.y}" width="72" height="16" rx="8" fill="#fff" opacity=".22"/></g>${numberTile(s.x, s.y - 34, 56, s.d, s.c, '#FFF8E8', 0)}`).join('')}
        ${kid(800, 582, 0.88, { shirt: '#F2853C', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${star(730, 330, 9, p.butter, 0.9)}
        ${mathGlyph(240, 470, '?', 58, p.ink, 0.13, -8)}`,
      decor: greenBits(p),
    });
  },
  'article-shape-patterns': () => {
    const p = P.orange;
    return card(p, {
      back: `${bits(p)}${mathGlyph(230, 270, '↻', 60, p.accent, 0.22, 0)}`,
      front: `
        ${[0, 1, 2].map((i) => `<g transform="translate(${330 + i * 130}, ${440}) rotate(${i * 30})"><rect x="-44" y="-44" width="88" height="88" rx="20" fill="${['#F2853C', '#3E9BD6', '#3FA983'][i]}"/><path d="M-16 10 L0 -14 L16 10Z" fill="#FFF8E8"/></g>`).join('')}
        <g transform="translate(640, 470)">
          <path d="M0 -46 L48 38 L-48 38Z" fill="#F8CE6B"/>
          <path d="M0 -20 L20 18 L-20 18Z" fill="#FFF8E8" opacity=".75"/>
        </g>
        ${kid(800, 584, 0.84, { shirt: '#3FA983', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${numberTile(250, 520, 54, '4', '#8B78D8', '#FFF8E8', -10)}
        ${star(620, 240, 8, p.butter, 0.9)}
        ${arrowCurve(580, 330, 0.6, -8, '#C95A4A')}`,
      decor: greenBits(p),
    });
  },
  'article-truth-telling': () => {
    const p = P.orange;
    return card(p, {
      back: `${mathGlyph(790, 310, '?', 86, p.accent, 0.16, 8)}${bits(p)}`,
      front: `
        ${kid(380, 584, 0.95, { shirt: '#F2B04A', pants: '#3B4C6E', style: 'girl', hat: true, pack: '#3E9BD6' })}
        ${magnifier(470, 450, 0.7, -12)}
        ${speechBubble(640, 260, 132, 92, '#FFFDF6', 'check')}
        ${speechBubble(760, 372, 110, 80, '#FFF8E8', 'cross')}
        ${speechBubble(520, 300, 108, 78, '#F6E9FF', 'cross')}
        ${numberTile(778, 514, 48, '3', '#3FA983', '#FFF8E8', 8)}
        ${puzzle(240, 500, 0.5, '#B8A5E8', -12)}
        ${star(880, 480, 7, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-weighing': () => {
    const p = P.orange;
    return card(p, {
      back: `${bits(p)}${mathGlyph(190, 300, '=', 54, p.ink, 0.1, -10)}`,
      front: `
        ${balance(470, 540, 0.95, 5, p)}
        ${numberTile(240, 490, 58, '9', '#E8AE3C', '#FFF8E8', -8)}
        ${numberTile(480, 560, 48, '9', '#F2853C', '#FFF8E8', 4)}
        ${numberTile(720, 490, 58, '9', '#3E9BD6', '#FFF8E8', 8)}
        ${kid(806, 582, 0.78, { shirt: '#F2853C', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${coin(610, 520, 22)}
        ${coin(650, 530, 17)}
        ${star(760, 250, 9, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-fraction-magic': () => {
    const p = P.sky;
    return card(p, {
      back: `${bits(p)}${mathGlyph(780, 270, '½', 64, p.accent, 0.2, 8)}`,
      front: `
        ${fractionPie(350, 462, 96, 2, 1, '#F2853C')}
        ${fractionPie(640, 462, 96, 3, 1, '#3E9BD6')}
        <g transform="translate(495, 400) rotate(-6)">
          <rect x="-34" y="-26" width="68" height="52" rx="12" fill="#FFFDF6"/>
          <path d="M-18 6 L0 -12 L18 6" fill="none" stroke="#3FA983" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        ${fractionBar(300, 300, 360, 30, 4, 2, '#B8A5E8')}
        ${kid(790, 584, 0.84, { shirt: '#3E9BD6', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(180, 380, 8, p.butter, 0.8)}
        ${numberTile(220, 520, 46, '⅓', '#3FA983', '#FFF8E8', -8)}`,
      decor: greenBits(p),
    });
  },
  'article-area-perimeter': () => {
    const p = P.sky;
    let cells = '';
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) cells += `<rect x="${368 + c * 38}" y="${398 + r * 38}" width="36" height="36" rx="5" fill="${(r + c) % 2 ? '#A9DDB8' : '#C6EDBC'}"/>`;
    }
    return card(p, {
      back: `${bits(p)}${mathGlyph(200, 280, 'm²', 46, p.ink, 0.12, -8)}`,
      front: `
        <rect x="352" y="382" width="168" height="168" rx="10" fill="#E8F6E9" opacity=".6"/>
        ${cells}
        <rect x="352" y="382" width="168" height="168" rx="10" fill="none" stroke="#B87A3E" stroke-width="7"/>
        ${Array.from({ length: 6 }, (_, i) => `<rect x="${350 + i * 33}" y="372" width="7" height="26" rx="3" fill="#C98A4E"/>`).join('')}
        ${Array.from({ length: 6 }, (_, i) => `<rect x="${350 + i * 33}" y="534" width="7" height="26" rx="3" fill="#C98A4E"/>`).join('')}
        ${ruler(680, 520, 0.84, -20)}
        ${kid(790, 584, 0.82, { shirt: '#3FA983', pants: '#3B4C6E', style: 'boy', cap: '#F2853C' })}
        ${tree(840, 546, 0.62, p, '#6BC58D')}
        ${star(610, 300, 8, p.butter, 0.8)}
        <g transform="translate(480, 310)">
          <path d="M-62 0 H62 M-62 -8 V8 M62 -8 V8" stroke="#22314B" stroke-width="4" stroke-linecap="round" opacity=".5"/>
        </g>`,
      decor: greenBits(p),
    });
  },
  'article-sequence-lab': () => {
    const p = P.sky;
    const heights = [42, 68, 100, 138, 180];
    return card(p, {
      back: `${bits(p)}${spiral(760, 300, 1.8, 8, '#3E9BD6', 6)}`,
      front: `
        ${heights.map((hh, i) => `<g transform="translate(${330 + i * 56}, ${540 - hh})"><rect width="44" height="${hh}" rx="13" fill="${['#F8CE6B', '#F2853C', '#6BC58D', '#3E9BD6', '#B8A5E8'][i]}"/><circle cx="22" cy="-18" r="6" fill="#FFF8E8"/></g>`).join('')}
        ${kid(770, 584, 0.86, { shirt: '#3E9BD6', pants: '#3B4C6E', style: 'girl', pack: '#F2853C' })}
        ${numberTile(660, 500, 44, '5', '#F2853C', '#FFF8E8', 6)}
        ${numberTile(622, 440, 38, '9', '#3FA983', '#FFF8E8', -6)}
        ${mathGlyph(220, 450, '+', 34, p.ink, 0.13, -10)}`,
      decor: greenBits(p),
    });
  },
  'article-probability-lab': () => {
    const p = P.sky;
    const bars = [34, 52, 42, 70, 58, 82];
    return card(p, {
      back: `${bits(p)}${mathGlyph(170, 300, '?', 64, p.accent, 0.16, -8)}`,
      front: `
        ${coin(330, 470, 52, '正')}
        ${coin(414, 500, 38, '反')}
        ${dice(596, 486, 0.76, 5, 8)}
        <g transform="translate(690, 310)">
          <rect x="-26" y="-122" width="214" height="154" rx="16" fill="#FFFDF6" opacity=".8"/>
          ${bars.map((hh, i) => `<rect x="${-8 + i * 32}" y="${22 - hh}" width="22" height="${hh}" rx="7" fill="${i % 2 === 0 ? '#3E9BD6' : '#F8CE6B'}"/>`).join('')}
          <path d="M-14 24 H178" stroke="#22314B" stroke-width="4" opacity=".35" stroke-linecap="round"/>
        </g>
        ${kid(818, 584, 0.8, { shirt: '#F2853C', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${star(250, 380, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-symmetry': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${snowflake(770, 250, 0.9, '#8B78D8')}`,
      front: `
        ${butterfly(450, 430, 1.15, '#B8A5E8')}
        <g transform="translate(670, 470)">
          <rect x="-56" y="-120" width="112" height="210" rx="46" fill="#DCEFFA" opacity=".85"/>
          <rect x="-56" y="-120" width="112" height="210" rx="46" fill="none" stroke="#3E9BD6" stroke-width="7"/>
          <path d="M-30 -70 L-6 -94" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
          <path d="M-36 66 C-10 46 12 46 36 66" stroke="#FFF8E8" stroke-width="4" fill="none" opacity=".7"/>
        </g>
        ${kid(800, 586, 0.76, { shirt: '#B8A5E8', pants: '#3B4C6E', style: 'girl', pack: '#3E9BD6' })}
        ${snowflake(220, 470, 0.55, '#FFFDF6')}
        ${star(600, 250, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-supermarket': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${clock(790, 250, 44)}`,
      front: `
        <g transform="translate(480, 548)">
          <rect x="-224" y="-26" width="448" height="30" rx="14" fill="#C98A4E"/>
          <rect x="-240" y="-34" width="480" height="18" rx="9" fill="#E8B06A"/>
        </g>
        ${apple(340, 492, 20)}
        ${apple(392, 486, 18, '#F8CE6B')}
        ${apple(438, 494, 19, '#6BC58D')}
        <g transform="translate(506, 490)"><circle r="19" fill="#F2853C"/><circle cx="-6" cy="-6" r="5" fill="#fff" opacity=".3"/></g>
        <g transform="translate(552, 492)"><circle r="18" fill="#E77B62"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".3"/></g>
        ${label(700, 486, 126, 30)}
        ${label(700, 524, 126, 30)}
        ${kid(270, 586, 0.9, { shirt: '#3FA983', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${basket(732, 560, 0.8)}
        ${coin(850, 430, 18)}
        ${star(680, 230, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-calendar': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}<circle cx="790" cy="270" r="34" fill="#F8CE6B"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${790 + Math.cos((i * Math.PI) / 4) * 48}" y1="${270 + Math.sin((i * Math.PI) / 4) * 48}" x2="${790 + Math.cos((i * Math.PI) / 4) * 62}" y2="${270 + Math.sin((i * Math.PI) / 4) * 62}" stroke="#F2B04A" stroke-width="6" stroke-linecap="round"/>`).join('')}`,
      front: `
        ${calendar(430, 440, 1.4)}
        ${clock(740, 470, 54)}
        ${numberTile(250, 470, 58, '2', '#3FA983', '#FFF8E8', -8)}
        ${numberTile(736, 330, 42, '29', '#E2643B', '#FFF8E8', 7)}
        <g transform="translate(230, 350) rotate(-8)">
          <path d="M-26 0 A26 26 0 0 1 26 0Z" fill="#F8CE6B"/>
          <circle cx="0" cy="-6" r="8" fill="#FFF8E8"/>
        </g>
        ${kid(806, 586, 0.78, { shirt: '#3FA983', pants: '#3B4C6E', style: 'girl', pack: '#F2853C' })}
        ${star(600, 230, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-kitchen': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 300, '½', 56, p.accent, 0.2, 8)}`,
      front: `
        ${pot(460, 498, 0.92)}
        ${cup(648, 498, 0.9)}
        ${recipeCard(300, 400, 0.9)}
        ${whisk(740, 430, 0.75)}
        ${kid(780, 586, 0.8, { shirt: '#FFFDF6', pants: '#3B4C6E', style: 'girl', hat: true })}
        ${star(620, 260, 8, p.butter, 0.8)}
        <g transform="translate(470, 410)"><circle r="8" fill="#FFFDF6" opacity=".8"/><circle cx="-18" cy="-14" r="5" fill="#FFFDF6" opacity=".6"/><circle cx="18" cy="-24" r="6" fill="#FFFDF6" opacity=".6"/></g>`,
      decor: greenBits(p),
    });
  },
  'article-pocket-money': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${coin(180, 280, 24)}${coin(228, 246, 18)}`,
      front: `
        ${piggy(470, 500, 0.95)}
        ${coinStack(680, 520, 4, 21)}
        ${coin(760, 540, 20)}
        ${target(790, 340, 0.62)}
        ${numberTile(260, 440, 52, '¥', '#F8CE6B', '#8A5A1E', -8)}
        ${kid(300, 586, 0.82, { shirt: '#3FA983', pants: '#3B4C6E', style: 'boy', cap: '#F2853C' })}
        ${star(600, 280, 8, p.butter, 0.8)}
        <g transform="translate(700, 420)">
          <rect x="-70" y="-20" width="140" height="64" rx="12" fill="#FFFDF6" opacity=".8"/>
          ${[28, 38, 46, 34].map((hh, i) => `<rect x="${-52 + i * 30}" y="${30 - hh}" width="18" height="${hh}" rx="6" fill="#3FA983" opacity="${0.5 + i * 0.12}"/>`).join('')}
        </g>`,
      decor: greenBits(p),
    });
  },
  'article-zero-story': () => {
    const p = P.lavender;
    return card(p, {
      back: `${star(760, 180, 12, p.butter, 0.9)}${scroll(760, 330, 0.7)}${bits(p)}`,
      front: `
        <g transform="translate(430, 430)" filter="url(#soft)">
          <ellipse cx="0" cy="0" rx="92" ry="118" fill="#F6E9FF"/>
          <ellipse cx="0" cy="0" rx="92" ry="118" fill="none" stroke="#8B78D8" stroke-width="30"/>
          <circle cx="-26" cy="-18" r="7" fill="#22314B"/><circle cx="26" cy="-18" r="7" fill="#22314B"/>
          <path d="M-18 18 Q0 32 18 18" stroke="#9A5A44" stroke-width="5" fill="none" stroke-linecap="round"/>
          <circle cx="-36" cy="6" r="6" fill="#F3B7C0" opacity=".7"/><circle cx="36" cy="6" r="6" fill="#F3B7C0" opacity=".7"/>
        </g>
        ${numberTile(680, 500, 64, '0', '#B8A5E8', '#FFF8E8', 8)}
        ${kid(810, 584, 0.74, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${star(300, 280, 8, p.butter, 0.8)}
        ${star(600, 260, 7, p.accent, 0.7)}`,
      decor: greenBits(p),
    });
  },
  'article-pi-story': () => {
    const p = P.lavender;
    const R = 110;
    const hex = Array.from({ length: 6 }, (_, i) => `${Math.cos((i * Math.PI) / 3 - Math.PI / 2) * R},${Math.sin((i * Math.PI) / 3 - Math.PI / 2) * R}`).join(' ');
    return card(p, {
      back: `${bits(p)}${mathGlyph(780, 260, 'π', 92, p.accent2, 0.3, 6)}`,
      front: `
        <g transform="translate(480, 430)">
          <circle r="${R}" fill="#FFF6E6" stroke="#8B78D8" stroke-width="8"/>
          <polygon points="${hex}" fill="#C4B0E8" opacity=".35" stroke="#8B78D8" stroke-width="4"/>
          <path d="M-${R} 0 H${R}" stroke="#E2643B" stroke-width="5" stroke-dasharray="9 7"/>
          <circle r="6" fill="#E2643B"/>
          <text x="0" y="-12" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#22314B" opacity=".65">π</text>
        </g>
        ${scroll(760, 520, 0.65)}
        ${numberTile(250, 470, 54, '3.14', '#F8CE6B', '#8A5A1E', -8)}
        ${kid(820, 586, 0.74, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${ruler(640, 300, 0.6, 12)}
        ${star(280, 300, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-fibonacci': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${spiral(720, 330, 2.1, 9, '#B8A5E8', 8)}`,
      front: `
        ${rabbit(340, 486, 1.05)}
        ${sunflower(640, 508, 0.95)}
        ${snail(820, 552, 0.62)}
        ${numberTile(250, 550, 42, '1', '#F8CE6B', '#FFF8E8', -6)}
        ${numberTile(300, 522, 38, '1', '#F2853C', '#FFF8E8', 4)}
        ${numberTile(346, 494, 34, '2', '#3FA983', '#FFF8E8', -4)}
        ${numberTile(386, 466, 30, '3', '#3E9BD6', '#FFF8E8', 6)}
        ${star(500, 270, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-golden-ratio': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${spiral(650, 360, 2.3, 10, '#E8AE3C', 8)}`,
      front: `
        <g transform="translate(420, 450)">
          <rect x="-140" y="-110" width="280" height="220" rx="8" fill="#FFF8E8" stroke="#8B78D8" stroke-width="5"/>
          <rect x="-140" y="-110" width="140" height="140" fill="#F6E9FF" stroke="#8B78D8" stroke-width="3"/>
          <path d="M-140 30 H140 M0 -110 V110" stroke="#B8A5E8" stroke-width="2" stroke-dasharray="6 5"/>
          <path d="M0 30 C40 30 60 70 60 110" stroke="#E2643B" stroke-width="5" fill="none"/>
        </g>
        ${sunflower(740, 520, 0.82)}
        ${ruler(260, 530, 0.7, -18)}
        ${numberTile(780, 300, 48, 'φ', '#B8A5E8', '#FFF8E8', 6)}
        ${kid(850, 590, 0.66, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'girl', pack: '#3E9BD6' })}
        ${star(260, 270, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-arabic-numerals': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${cloud(220, 240, 0.75, '#FFFDF6', 0.65)}`,
      front: `
        <path d="M200 560 C320 500 420 600 540 540 C660 480 720 560 830 520" stroke="#D9B98C" stroke-width="26" fill="none" stroke-linecap="round" opacity=".55"/>
        ${numberTile(330, 500, 62, '1', '#F2853C', '#FFF8E8', -8)}
        ${numberTile(470, 526, 58, '2', '#3FA983', '#FFF8E8', 7)}
        ${numberTile(620, 486, 56, '3', '#3E9BD6', '#FFF8E8', -6)}
        ${numberTile(760, 508, 52, '0', '#B8A5E8', '#FFF8E8', 9)}
        ${kid(240, 586, 0.74, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${star(540, 300, 8, p.butter, 0.8)}
        ${mathGlyph(700, 320, '+', 36, p.ink, 0.12, 8)}`,
      decor: greenBits(p),
    });
  },
  'article-observation': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(780, 300, '?', 70, p.accent, 0.15, 8)}`,
      front: `
        ${eye(430, 410, 1.05)}
        ${magnifier(620, 470, 0.66, -14)}
        ${kid(800, 586, 0.8, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'girl', pack: '#8B78D8' })}
        <g transform="translate(270, 520)">
          <rect x="-56" y="-56" width="112" height="112" rx="10" fill="#FFFDF6" opacity=".75"/>
          <path d="M-28 -56 V56 M28 -56 V56 M-56 -28 H56 M-56 28 H56" stroke="#DDE7F0" stroke-width="3"/>
          <circle cx="-28" cy="-28" r="11" fill="#F2853C"/><circle cx="28" cy="28" r="9" fill="#3FA983"/>
        </g>
        ${star(660, 270, 8, p.butter, 0.85)}
        ${numberTile(690, 550, 42, '4', '#3E9BD6', '#FFF8E8', 7)}`,
      decor: greenBits(p),
    });
  },
  'article-induction': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 280, '→', 58, p.accent, 0.2, 0)}`,
      front: `
        ${domino(340, 470, 0.9, -16, 2, 3)}
        ${domino(440, 492, 0.9, 12, 1, 2)}
        ${domino(540, 516, 0.9, -10, 3, 1)}
        ${domino(640, 540, 0.9, 14, 2, 4)}
        ${kid(800, 586, 0.8, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${numberTile(270, 330, 54, '1', '#F2853C', '#FFF8E8', -8)}
        ${numberTile(340, 302, 46, '3', '#3FA983', '#FFF8E8', 6)}
        ${numberTile(404, 278, 40, '6', '#3E9BD6', '#FFF8E8', -4)}
        ${star(720, 350, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-reverse-thinking': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(180, 300, '←', 58, p.accent, 0.18, 0)}`,
      front: `
        ${maze(400, 430, 1.15)}
        ${arrowCurve(620, 350, 0.9, 18, '#C95A4A')}
        ${key(760, 480, 0.8, -18)}
        ${kid(280, 586, 0.84, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'boy', cap: '#F2853C' })}
        ${numberTile(790, 360, 48, '?', '#8B78D8', '#FFF8E8', 8)}
        ${star(620, 250, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-space': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 270, '3D', 42, p.ink, 0.12, 6)}`,
      front: `
        ${cube(400, 500, 1.15, ['#F8CE6B', '#F2853C', '#3E9BD6'])}
        ${netCube(670, 450, 0.85)}
        ${kid(820, 586, 0.72, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'girl', pack: '#8B78D8' })}
        <g transform="translate(240, 380) rotate(-10)">
          <path d="M0 0 L76 -16 L24 14 L18 38 L8 20Z" fill="#FFFDF6"/>
        </g>
        <path d="M400 340 C480 300 560 330 600 380" stroke="#8B78D8" stroke-width="3" stroke-dasharray="7 7" fill="none"/>
        ${star(700, 270, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-matchstick': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${mathGlyph(770, 270, '=', 58, p.accent, 0.18, 8)}`,
      front: `
        <g transform="translate(300, 420) scale(1.25)">
          ${matchEquation(0, 0, p)}
        </g>
        <g transform="translate(690, 330) rotate(18)">
          ${matchstick(0, 0, 82, 0)}
        </g>
        ${magnifier(720, 500, 0.55, -16)}
        ${kid(840, 590, 0.68, { shirt: '#E77B62', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${star(620, 250, 8, p.butter, 0.85)}
        ${numberTile(230, 300, 48, '6', '#E77B62', '#FFF8E8', -8)}`,
      decor: greenBits(p),
    });
  },
  'article-number-riddle': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${mathGlyph(780, 280, '?', 72, p.accent, 0.16, 8)}`,
      front: `
        ${lock(430, 440, 1.15)}
        ${key(700, 410, 0.72, 18)}
        ${numberTile(330, 300, 44, '1', '#E77B62', '#FFF8E8', -8)}
        ${numberTile(390, 272, 40, '0', '#F8CE6B', '#8A5A1E', 6)}
        ${numberTile(446, 250, 36, '8', '#3FA983', '#FFF8E8', -4)}
        ${numberTile(498, 232, 32, '9', '#3E9BD6', '#FFF8E8', 7)}
        ${kid(820, 590, 0.74, { shirt: '#E77B62', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(620, 250, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-logic-grid': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${speechBubble(780, 250, 104, 74, '#FFFDF6', 'check')}`,
      front: `
        <g transform="translate(480, 440)" filter="url(#soft)">
          <rect x="-150" y="-110" width="300" height="220" rx="16" fill="#FFFDF6"/>
          ${[0, 1, 2, 3].map((i) => `<path d="M${-150 + i * 100} -110 V110 M-150 ${-110 + i * 73.3} H150" stroke="#DDE7F0" stroke-width="3"/>`).join('')}
          ${[[-100, -36, '#F2853C'], [0, 36, '#3FA983'], [100, 0, '#3E9BD6']].map(([cx, cy, c], i) => `<g transform="translate(${cx},${cy})"><circle r="18" fill="${c}"/><text x="0" y="7" text-anchor="middle" font-family="Segoe UI, Arial" font-size="20" font-weight="700" fill="#FFF8E8">${i + 1}</text></g>`).join('')}
          ${[[-100, 36], [0, -36], [100, 36], [-100, 0], [100, -36]].map(([cx, cy]) => `<path d="M${cx - 10} ${cy} L${cx - 2} ${cy + 9} L${cx + 12} ${cy - 9}" stroke="#3FA983" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
        </g>
        ${kid(820, 586, 0.72, { shirt: '#E77B62', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${puzzle(250, 500, 0.5, '#B8A5E8', -10)}
        ${star(650, 280, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-brain-teaser': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${lightRays(720, 300, 66, '#F2B04A')}`,
      front: `
        ${bulb(700, 400, 1.05)}
        ${snail(340, 520, 1.05)}
        <g transform="translate(430, 560)">
          <ellipse cx="0" cy="0" rx="66" ry="18" fill="#7CC8EE" opacity=".8"/>
          <ellipse cx="8" cy="-4" rx="30" ry="11" fill="#6BC58D" opacity=".9"/>
          <path d="M8 -14 L20 -30" stroke="#3FA983" stroke-width="4" stroke-linecap="round"/>
        </g>
        ${kid(820, 590, 0.72, { shirt: '#E77B62', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${mathGlyph(250, 300, '?', 62, p.accent, 0.2, -8)}
        ${numberTile(580, 540, 42, '29', '#3E9BD6', '#FFF8E8', 8)}`,
      decor: greenBits(p),
    });
  },
};