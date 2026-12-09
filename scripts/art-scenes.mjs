import {
  palettes, svgDoc, baseDefs, backdrop, island, cloud, star, mathGlyph, tree, bush, flower,
  kid, owl, magnifier, numberTile, fractionPie, fractionBar, coin, coinStack, balance, clock,
  calendar, book, flask, gear, dice, cube, puzzle, speechBubble, footprints, arrowCurve, maze,
  bulb, butterfly, spiral, rabbit, snail, sunflower, trophy, lock, key, basket, pot, piggy,
  ruler, protractor, matchstick, matchDigit, matchEquation, balloon, flag, abacus, pyramid,
  cat, robot, floatingRock, label, lightRays,
} from './art-library.mjs';

function card(palette, { back = '', front = '', decor = '', islandY = 548, rx = 350, scaleY = 1 } = {}) {
  const w = 960;
  const h = 720;
  const defs = baseDefs(palette);
  const stage = [
    backdrop(palette, w, h),
    back,
    island(480, islandY, rx, palette, { scaleY }),
    decor,
    front,
  ].join('');
  return svgDoc(w, h, stage, defs);
}

function floatingBits(p) {
  return `
    ${star(118, 216, 10, p.butter, 0.85)}
    ${star(842, 268, 8, p.accent, 0.55)}
    ${star(700, 118, 7, p.lavender, 0.8)}
    ${mathGlyph(160, 420, '+', 34, p.ink, 0.12, -12)}
    ${mathGlyph(806, 424, '=', 32, p.ink, 0.12, 8)}`;
}

function groundBits(p) {
  return `
    ${flower(150, 596, 1.1, p.accent)}
    ${flower(830, 610, 0.9, p.butter)}
    ${bush(200, 604, 0.55, p.mint)}
    ${bush(780, 600, 0.5, p.mint)}`;
}

export const heroScene = () => {
  const p = palettes.hero;
  const w = 1792;
  const h = 1024;
  const defs = baseDefs(p);

  const castle = `<g transform="translate(1170,826) scale(1.06)">
    <rect x="-235" y="-196" width="104" height="196" rx="34" fill="#F3D3AC"/>
    <path d="M-242 -196 L-183 -292 L-124 -196Z" fill="#E2643B"/>
    <rect x="-202" y="-156" width="38" height="48" rx="18" fill="#8FCBE8"/>
    <rect x="131" y="-220" width="104" height="220" rx="34" fill="#F3D3AC"/>
    <path d="M124 -220 L183 -326 L242 -220Z" fill="#E2643B"/>
    <rect x="164" y="-178" width="38" height="48" rx="18" fill="#8FCBE8"/>
    <rect x="-86" y="-274" width="172" height="274" rx="44" fill="#FFF0D8"/>
    <path d="M-102 -274 L0 -404 L102 -274Z" fill="#3E9BD6"/>
    <rect x="-236" y="-18" width="472" height="24" rx="12" fill="#D8A873" opacity=".55"/>
    <circle cx="-183" cy="-266" r="10" fill="#F8CE6B"/>
    <circle cx="183" cy="-292" r="10" fill="#F8CE6B"/>
    <path d="M0 -404 L0 -448" stroke="#8A6646" stroke-width="6" stroke-linecap="round"/>
    <path d="M2 -446 C24 -454 38 -438 60 -446 L60 -418 C38 -410 24 -426 2 -418Z" fill="#F8CE6B"/>
    <circle cx="0" cy="-210" r="26" fill="#8FCBE8" opacity=".85"/>
    <rect x="-26" y="-150" width="52" height="66" rx="26" fill="#8FCBE8" opacity=".85"/>
    <path d="M-34 0 L-34 -54 C-34 -86 34 -86 34 -54 L34 0Z" fill="#8A5A2E"/>
    <path d="M192 -168 C264 -140 270 -74 224 -8 C208 12 206 40 218 62" fill="none" stroke="#F8CE6B" stroke-width="24" stroke-linecap="round"/>
    <path d="M192 -168 C264 -140 270 -74 224 -8 C208 12 206 40 218 62" fill="none" stroke="#FFE9AE" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  </g>`;

  const river = `<path d="M1140 828 C1080 832 1030 840 980 838 C944 836 920 846 914 862" stroke="#7CC8EE" stroke-width="44" stroke-linecap="round" fill="none" opacity=".95"/>
    <path d="M1140 828 C1080 832 1030 840 980 838 C944 836 920 846 914 862" stroke="#BCE7FA" stroke-width="12" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M914 862 C900 900 880 936 856 986 L906 986 C926 936 940 898 946 862Z" fill="#7CC8EE" opacity=".9"/>
    <path d="M924 868 C912 904 898 936 882 976" stroke="#BCE7FA" stroke-width="9" stroke-linecap="round" fill="none" opacity=".8"/>`;

  const bridge = `<g transform="translate(1032,836) rotate(-3)">
    <rect x="-96" y="-16" width="192" height="34" rx="14" fill="#D9A56E"/>
    ${[-78, -52, -26, 0, 26, 52, 78].map((dx) => `<rect x="${dx - 7}" y="-20" width="14" height="42" rx="6" fill="#B87A3E"/>`).join('')}
    <path d="M-96 -26 C-60 -66 60 -66 96 -26" fill="none" stroke="#B87A3E" stroke-width="7"/>
  </g>`;

  const stage = `
    ${backdrop(p, w, h, { sun: [1470, 185] })}
    ${cloud(250, 195, 1.7, '#FFFDF6', 0.75)}
    ${cloud(1370, 390, 1.15, '#FFFDF6', 0.7)}
    ${cloud(820, 132, 0.75, '#FFFDF6', 0.55)}
    ${star(430, 260, 14, p.butter, 0.9)}
    ${star(1330, 190, 11, p.lavender, 0.8)}
    ${star(1530, 470, 9, p.accent, 0.6)}
    ${mathGlyph(410, 480, 'π', 54, p.ink, 0.12, -10)}
    ${mathGlyph(1590, 560, '÷', 48, p.ink, 0.1, 12)}
    ${island(980, 752, 640, p, { ry: 86, scaleY: 0.95 })}
    ${river}
    ${castle}
    ${bridge}
    <g transform="translate(560,842)">
      ${kid(0, 0, 1.28, { shirt: '#F2853C', pants: '#3B4C6E', style: 'girl', pack: '#3E9BD6', shoes: '#E2643B' })}
    </g>
    <g transform="translate(724,848)">
      ${kid(0, 0, 1.18, { shirt: '#3E9BD6', pants: '#3B4C6E', style: 'boy', hair: '#2E2A28', cap: '#F8CE6B' })}
    </g>
    ${tree(392, 812, 1.35, p, '#7ED0B4')}
    ${tree(1528, 806, 1.1, p, '#79CFB2')}
    ${bush(486, 822, 0.85, '#6BC58D')}
    ${bush(1438, 816, 0.75, '#6BC58D')}
    ${flower(520, 858, 1.5, '#F2853C')}
    ${flower(1482, 846, 1.3, '#F8CE6B')}
    ${flower(1438, 858, 1.1, '#B8A5E8')}
    ${numberTile(565, 330, 126, '3', '#F2853C', '#FFF8E8', -8)}
    ${numberTile(1390, 320, 116, '7', '#8B78D8', '#FFF8E8', 9)}
    ${numberTile(1210, 230, 82, '5', '#3FA983', '#FFF8E8', 6)}
    <g transform="translate(800,190) rotate(-8)">
      <path d="M0 0 L86 -18 L28 16 L20 44 L8 22Z" fill="#FFFDF6"/>
      <path d="M28 16 L86 -18" stroke="#DDE7F0" stroke-width="3"/>
    </g>
    <g transform="translate(1510,560) rotate(14)">
      <path d="M0 0 L48 0 L48 48Z" fill="#F8CE6B"/>
      <circle cx="-34" cy="-12" r="18" fill="#7ED0B4" opacity=".8"/>
      <rect x="-70" y="46" width="38" height="38" rx="9" fill="#B8A5E8" opacity=".85"/>
    </g>
    ${floatingRock(228, 590, 1.2, p)}
    ${tree(228, 586, 0.82, p, '#7ED0B4')}
    <g transform="translate(300, 594) rotate(-8)">
      <path d="M0 0 C80 -20 150 12 208 4" stroke="#B87A3E" stroke-width="9" fill="none" stroke-linecap="round"/>
      ${[20, 54, 88, 122, 156].map((dx) => `<rect x="${dx}" y="-8" width="12" height="20" rx="5" fill="#D9A56E"/>`).join('')}
    </g>
    ${star(850, 640, 8, p.butter, 0.8)}
    ${star(1100, 560, 7, p.lavender, 0.8)}
  `;
  return svgDoc(w, h, stage, defs);
};

export const topicScenes = {
  'topic-detective': () => {
    const p = palettes.orange;
    return card(p, {
      back: `${footprints(300, 330, 1.2, p.earth2, -18)}
        ${footprints(390, 392, 1.1, p.earth2, -22)}
        ${mathGlyph(790, 250, '?', 150, p.accent, 0.18, 8)}
        ${gear(170, 250, 30, 8, '#B8A5E8')}`,
      front: `
        ${kid(288, 578, 1, { shirt: '#F2B04A', pants: '#3B4C6E', style: 'girl', hat: true, pack: '#3E9BD6' })}
        ${magnifier(392, 462, 0.82, -16)}
        ${owl(706, 520, 0.95)}
        ${speechBubble(682, 306, 138, 92, '#FFFDF6', 'cross')}
        ${speechBubble(838, 386, 102, 76, '#FFF8E8', 'check')}
        ${numberTile(574, 340, 74, '3', '#F2853C', '#FFF8E8', -9)}
        ${numberTile(800, 486, 58, '7', '#3FA983', '#FFF8E8', 12)}
        ${puzzle(178, 486, 0.55, p.lavender, 14)}
        ${tree(846, 540, 0.8, p, '#79CFB2')}
        ${bush(200, 566, 0.6, '#6BC58D')}
        ${star(660, 200, 9, p.butter, 0.8)}`,
      decor: groundBits(p),
    });
  },
  'topic-lab': () => {
    const p = palettes.sky;
    return card(p, {
      back: `${gear(180, 230, 38, 9, '#8B78D8')}
        ${gear(812, 208, 27, 7, '#6BC58D')}
        ${star(650, 160, 8, p.butter, 0.8)}
        ${mathGlyph(760, 470, 'π', 46, p.ink, 0.1, 6)}`,
      front: `
        <rect x="240" y="524" width="430" height="26" rx="13" fill="#C98A4E"/>
        <rect x="252" y="534" width="406" height="10" rx="5" fill="#A96F3A" opacity=".6"/>
        ${flask(320, 512, 1.05, '#7ED0B4')}
        ${flask(414, 502, 0.78, '#B8A5E8')}
        ${abacus(646, 510, 0.9)}
        ${cube(776, 520, 0.66, ['#F8CE6B', '#F2853C', '#3E9BD6'])}
        ${kid(522, 592, 0.95, { shirt: '#FFFDF6', pants: '#3E9BD6', style: 'boy', cap: '#F2853C' })}
        ${robot(760, 578, 0.62)}
        ${fractionBar(300, 300, 300, 30, 4, 3, '#3E9BD6')}
        ${fractionPie(700, 310, 54, 6, 4, '#F8CE6B')}
        ${numberTile(520, 240, 64, '½', '#3FA983', '#FFF8E8', 7)}
        ${star(880, 420, 8, p.accent, 0.6)}`,
      decor: groundBits(p),
    });
  },
  'topic-life': () => {
    const p = palettes.mint;
    return card(p, {
      back: `${clock(792, 246, 48)}
        ${calendar(196, 272, 0.7)}
        ${star(360, 200, 8, p.butter, 0.8)}`,
      front: `
        <g transform="translate(480,548)">
          <rect x="-238" y="-226" width="476" height="26" rx="13" fill="#E2643B"/>
          <path d="M-238 -200 L238 -200 L238 -142 C218 -130 198 -156 178 -142 C158 -130 138 -156 118 -142 C98 -130 78 -156 58 -142 C38 -130 18 -156 -2 -142 C-22 -130 -42 -156 -62 -142 C-82 -130 -102 -156 -122 -142 C-142 -130 -162 -156 -182 -142 C-202 -130 -222 -156 -238 -142Z" fill="#FFFDF6"/>
          ${[-180, -108, -36, 36, 108, 180].map((dx) => `<rect x="${dx - 20}" y="-196" width="34" height="54" rx="18" fill="#F2853C" opacity=".8"/>`).join('')}
          <rect x="-224" y="-142" width="16" height="142" rx="8" fill="#B87A3E"/>
          <rect x="208" y="-142" width="16" height="142" rx="8" fill="#B87A3E"/>
          <rect x="-230" y="-26" width="460" height="30" rx="14" fill="#C98A4E"/>
          <rect x="-248" y="-34" width="496" height="18" rx="9" fill="#E8B06A"/>
        </g>
        <circle cx="360" cy="500" r="24" fill="#F2853C"/>
        <circle cx="414" cy="494" r="22" fill="#F8CE6B"/>
        <circle cx="466" cy="502" r="24" fill="#6BC58D"/>
        <circle cx="520" cy="494" r="21" fill="#E77B62"/>
        <circle cx="572" cy="502" r="23" fill="#F2B04A"/>
        ${kid(262, 586, 0.95, { shirt: '#3FA983', pants: '#3B4C6E', style: 'girl', pack: '#F2853C' })}
        ${basket(640, 566, 0.72)}
        ${cat(788, 574, 0.82)}
        ${coin(700, 470, 20)}
        ${coin(738, 486, 15)}
        ${numberTile(818, 340, 54, '¥', '#F8CE6B', '#8A5A1E', 8)}
        ${star(660, 190, 9, p.butter, 0.8)}`,
      decor: groundBits(p),
    });
  },
  'topic-stories': () => {
    const p = palettes.lavender;
    return card(p, {
      back: `${star(720, 170, 14, p.butter, 0.9)}
        ${mathGlyph(760, 300, 'π', 72, p.accent2, 0.35, 10)}
        ${cloud(210, 230, 0.9, '#FFFDF6', 0.7)}`,
      front: `
        ${book(480, 548, 1.18)}
        <g transform="translate(480,506) scale(0.62)">
          <rect x="-84" y="-190" width="168" height="190" rx="34" fill="#FFF0D8"/>
          <path d="M-98 -190 L0 -288 L98 -190Z" fill="#8B78D8"/>
          <rect x="-24" y="-98" width="48" height="58" rx="22" fill="#8FCBE8" opacity=".9"/>
          <path d="M-28 0 L-28 -44 C-28 -70 28 -70 28 -44 L28 0Z" fill="#8A5A2E"/>
          <path d="M0 -288 L0 -320" stroke="#8A6646" stroke-width="4"/>
          <path d="M2 -318 C18 -324 28 -312 44 -318 L44 -298 C28 -292 18 -304 2 -298Z" fill="#F8CE6B"/>
        </g>
        ${kid(258, 584, 0.9, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${numberTile(686, 330, 76, '0', '#B8A5E8', '#FFF8E8', -10)}
        ${numberTile(584, 258, 56, '9', '#F8CE6B', '#8A5A1E', 8)}
        ${numberTile(790, 430, 48, '∞', '#3FA983', '#FFF8E8', 12)}
        ${star(340, 300, 9, p.butter, 0.9)}
        ${star(806, 250, 7, p.accent, 0.7)}
        ${butterfly(850, 500, 0.52, '#C4B0E8')}
        <g transform="translate(700, 200) rotate(-10)">
          <path d="M0 0 L68 -14 L22 12 L16 34 L6 16Z" fill="#FFFDF6"/>
        </g>`,
      decor: groundBits(p),
    });
  },
  'topic-thinking': () => {
    const p = palettes.butter;
    const thought = `<g transform="translate(614,292)">
      <ellipse cx="0" cy="0" rx="172" ry="104" fill="#FFFDF6"/>
      <circle cx="-120" cy="-52" r="62" fill="#FFFDF6"/>
      <circle cx="0" cy="-88" r="66" fill="#FFFDF6"/>
      <circle cx="124" cy="-46" r="58" fill="#FFFDF6"/>
      <circle cx="-158" cy="20" r="44" fill="#FFFDF6"/>
      <circle cx="158" cy="24" r="40" fill="#FFFDF6"/>
      <circle cx="-70" cy="104" r="24" fill="#FFFDF6"/>
      <circle cx="-120" cy="142" r="16" fill="#FFFDF6"/>
      <circle cx="-160" cy="172" r="10" fill="#FFFDF6"/>
    </g>`;
    return card(p, {
      back: `${star(760, 180, 10, p.butter, 0.9)}
        ${star(230, 260, 8, p.accent, 0.6)}
        ${mathGlyph(820, 480, '?', 60, p.ink, 0.12, 12)}`,
      front: `
        ${thought}
        ${gear(548, 280, 34, 9, '#8B78D8')}
        ${gear(626, 248, 24, 7, '#6BC58D')}
        ${puzzle(700, 318, 0.56, '#F2853C', 10)}
        ${maze(560, 354, 0.52)}
        ${cube(662, 396, 0.56, ['#F8CE6B', '#F2853C', '#3E9BD6'])}
        ${kid(310, 584, 0.98, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'boy', cap: '#E2643B' })}
        ${bulb(206, 360, 0.58)}
        ${lightRays(206, 330, 64, '#F2B04A')}
        ${numberTile(790, 540, 46, '3', '#3FA983', '#FFF8E8', -8)}
        ${butterfly(838, 470, 0.46, '#C4B0E8')}`,
      decor: groundBits(p),
    });
  },
  'topic-challenge': () => {
    const p = palettes.rose;
    return card(p, {
      back: `${balloon(200, 300, 0.95, '#E77B62')}
        ${star(760, 190, 10, p.butter, 0.9)}
        ${star(850, 350, 8, p.lavender, 0.7)}`,
      front: `
        ${pyramid(336, 540, 0.72)}
        ${flag(190, 536, 1, '#E2643B')}
        ${trophy(522, 500, 0.92)}
        <g transform="translate(690, 500)">
          ${dice(0, 0, 0.8, 6, -8)}
        </g>
        ${lock(792, 340, 0.62)}
        ${floatingRock(690, 384, 0.8, p)}
        ${matchEquation(640, 300, p)}
        ${kid(846, 574, 0.82, { shirt: '#E77B62', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${coin(300, 470, 22)}
        ${coin(342, 482, 16)}
        ${arrowCurve(460, 300, 0.62, 8, '#C95A4A')}`,
      decor: groundBits(p),
    });
  },
};

export const labScenes = {
  'lab-fraction': () => {
    const p = palettes.sky;
    return card(p, {
      back: `${star(760, 170, 10, p.butter, 0.9)}
        ${mathGlyph(170, 300, '½', 70, p.ink, 0.14, -10)}`,
      front: `
        ${fractionPie(300, 462, 96, 2, 1, '#F2853C')}
        ${fractionPie(660, 462, 96, 3, 1, '#3E9BD6')}
        ${arrowCurve(480, 420, 0.9, 0, '#8B78D8')}
        ${fractionBar(290, 330, 380, 32, 8, 5, '#F2853C')}
        ${fractionBar(350, 378, 260, 26, 4, 2, '#3E9BD6')}
        ${kid(790, 582, 0.86, { shirt: '#FFFDF6', pants: '#3E9BD6', style: 'girl', pack: '#F2853C' })}
        ${numberTile(520, 250, 58, '=', '#3FA983', '#FFF8E8', 6)}
        ${star(160, 470, 8, p.accent, 0.6)}`,
      decor: groundBits(p),
    });
  },
  'lab-area': () => {
    const p = palettes.mint;
    let grid = '';
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        grid += `<rect x="${336 + c * 44}" y="${344 + r * 44}" width="42" height="42" rx="6" fill="${(r + c) % 2 === 0 ? '#BDE8C5' : '#A9DDB8'}"/>`;
      }
    }
    return card(p, {
      back: `${mathGlyph(780, 230, '×', 44, p.ink, 0.12, 8)}`,
      front: `
        <g transform="translate(0,0)">
          <rect x="326" y="334" width="278" height="234" rx="14" fill="#E8F6E9" opacity=".5"/>
          ${grid}
          <rect x="326" y="334" width="278" height="234" rx="14" fill="none" stroke="#B87A3E" stroke-width="8"/>
          ${Array.from({ length: 8 }, (_, i) => `<circle cx="${326 + i * 40}" cy="330" r="6" fill="#C98A4E"/>`).join('')}
          ${Array.from({ length: 8 }, (_, i) => `<circle cx="${326 + i * 40}" cy="572" r="6" fill="#C98A4E"/>`).join('')}
          ${Array.from({ length: 7 }, (_, i) => `<circle cx="322" cy="${334 + i * 40}" r="6" fill="#C98A4E"/>`).join('')}
          ${Array.from({ length: 7 }, (_, i) => `<circle cx="608" cy="${334 + i * 40}" r="6" fill="#C98A4E"/>`).join('')}
          ${[[424, 462], [476, 506], [536, 420]].map(([cx, cy]) => `<g transform="translate(${cx},${cy})"><circle r="9" fill="#F2853C"/><circle cx="-8" cy="-8" r="7" fill="#3FA983"/><circle cx="8" cy="-8" r="7" fill="#3FA983"/></g>`).join('')}
        </g>
        ${ruler(760, 520, 0.86, -18)}
        ${kid(800, 592, 0.82, { shirt: '#3FA983', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(700, 260, 8, p.butter, 0.8)}
        <g transform="translate(480,290)">
          <path d="M-90 0 H90 M-90 -8 V8 M90 -8 V8" stroke="#22314B" stroke-width="4" stroke-linecap="round"/>
          <text x="0" y="-14" text-anchor="middle" font-family="Segoe UI, Arial" font-size="22" fill="#22314B" opacity=".55">6</text>
        </g>`,
      decor: groundBits(p),
    });
  },
  'lab-probability': () => {
    const p = palettes.rose;
    const bars = [36, 58, 44, 76, 62, 88];
    return card(p, {
      back: `${mathGlyph(180, 300, '?', 74, p.ink, 0.12, -8)}`,
      front: `
        ${coin(340, 470, 58, '正')}
        ${coin(430, 506, 42, '反')}
        ${dice(600, 486, 0.78, 4, 8)}
        <g transform="translate(710, 300)">
          <rect x="-20" y="-120" width="220" height="150" rx="18" fill="#FFFDF6" opacity=".75"/>
          ${bars.map((hh, i) => `<rect x="${-2 + i * 32}" y="${20 - hh}" width="22" height="${hh}" rx="8" fill="${i % 2 === 0 ? '#E77B62' : '#F8CE6B'}"/>`).join('')}
          <path d="M-8 22 H190" stroke="#22314B" stroke-width="4" stroke-linecap="round" opacity=".35"/>
        </g>
        ${kid(820, 586, 0.8, { shirt: '#E77B62', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${star(240, 420, 8, p.butter, 0.8)}
        ${numberTile(250, 540, 46, '⅔', '#3FA983', '#FFF8E8', -8)}`,
      decor: groundBits(p),
    });
  },
  'lab-sequence': () => {
    const p = palettes.butter;
    const heights = [40, 70, 104, 142, 184];
    return card(p, {
      back: `${spiral(760, 350, 2.1, 10, '#E8AE3C', 7)}
        ${star(800, 220, 9, p.butter, 0.9)}`,
      front: `
        ${heights.map((hh, i) => `<g transform="translate(${300 + i * 58}, ${544 - hh})"><rect width="46" height="${hh}" rx="14" fill="${['#F8CE6B', '#F2853C', '#6BC58D', '#3E9BD6', '#B8A5E8'][i]}"/><circle cx="23" cy="-18" r="7" fill="#FFF8E8"/></g>`).join('')}
        ${kid(720, 586, 0.88, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'girl', pack: '#3E9BD6' })}
        ${numberTile(650, 500, 46, '5', '#F2853C', '#FFF8E8', 6)}
        ${numberTile(610, 430, 40, '8', '#3FA983', '#FFF8E8', -6)}
        ${mathGlyph(220, 430, '+', 36, p.ink, 0.14, -12)}`,
      decor: groundBits(p),
    });
  },
};