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

function tag(x, y, w, h, text, fill = '#FFFDF6', color = '#22314B', size = 26) {
  return `<g transform="translate(${x},${y})" filter="url(#soft)">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(h / 3, 20)}" fill="${fill}"/>
    <text x="0" y="${size * 0.36}" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-weight="900" font-size="${size}" fill="${color}">${text}</text>
  </g>`;
}

function talk(x, y, w, h, text, fill = '#FFFDF6', color = '#22314B') {
  return `<g transform="translate(${x},${y})" filter="url(#soft)">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(h / 3, 22)}" fill="${fill}"/>
    <path d="M-14 ${h / 2 - 2} L2 ${h / 2 + 18} L18 ${h / 2 - 2}Z" fill="${fill}"/>
    <text x="0" y="${h * 0.12}" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-weight="900" font-size="${h * 0.36}" fill="${color}">${text}</text>
  </g>`;
}

function sheep(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="0" rx="34" ry="25" fill="#FFFDF6"/>
    ${[[-18, -8], [-4, -16], [12, -10], [18, 4], [2, 10], [-14, 8]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="13" fill="#FFFDF6"/>`).join('')}
    <ellipse cx="30" cy="-12" rx="16" ry="14" fill="#E7D7C8"/>
    <circle cx="35" cy="-15" r="2.6" fill="#22314B"/><circle cx="44" cy="-15" r="2.6" fill="#22314B"/>
    <path d="M22 -22 C20 -34 32 -34 34 -26" stroke="#C9B49F" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="-14" y="17" width="8" height="18" rx="4" fill="#C9B49F"/>
    <rect x="8" y="17" width="8" height="18" rx="4" fill="#C9B49F"/>
  </g>`;
}

function wolf(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="0" rx="36" ry="23" fill="#9AA8BC"/>
    <circle cx="28" cy="-8" r="19" fill="#9AA8BC"/>
    <path d="M14 -22 L10 -42 L28 -28Z" fill="#9AA8BC"/>
    <path d="M40 -24 L48 -44 L54 -22Z" fill="#9AA8BC"/>
    <circle cx="22" cy="-12" r="3" fill="#22314B"/><circle cx="37" cy="-12" r="3" fill="#22314B"/>
    <path d="M44 -2 L58 4 L44 8Z" fill="#22314B"/>
    <path d="M-20 17 L-16 34 M8 17 L12 34" stroke="#7C8CA3" stroke-width="8" stroke-linecap="round"/>
    <path d="M-36 -6 C-52 -16 -48 8 -34 6" stroke="#9AA8BC" stroke-width="10" fill="none" stroke-linecap="round"/>
  </g>`;
}

function cabbage(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <circle r="30" fill="#6BC58D"/>
    <path d="M0 -30 C-14 -18 -12 6 0 16 C12 6 14 -18 0 -30Z" fill="#A6E0B6"/>
    <path d="M-28 4 C-16 -6 2 -4 10 4 C0 16 -18 16 -28 4Z" fill="#A6E0B6"/>
    <path d="M22 -12 C14 -20 -2 -18 -8 -10 C0 0 14 0 22 -12Z" fill="#A6E0B6"/>
  </g>`;
}

function boat(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-52 0 H52 L38 24 H-38Z" fill="#C68B67"/>
    <path d="M-52 0 H52" stroke="#9B6B4A" stroke-width="5"/>
    <path d="M0 -4 V-58" stroke="#9B6B4A" stroke-width="5"/>
    <path d="M4 -54 L4 -8 L44 -8Z" fill="#FFF8E8"/>
  </g>`;
}

function shirt(x, y, s = 1, color = '#E77B62') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-26 -24 L-12 -32 C-4 -24 4 -24 12 -32 L26 -24 L34 -6 L20 2 L20 30 H-20 V2 L-34 -6Z" fill="${color}" stroke="#FFFDF6" stroke-width="4"/>
    <path d="M-12 -32 C-8 -20 8 -20 12 -32" fill="none" stroke="#FFFDF6" stroke-width="4"/>
  </g>`;
}

function pants(x, y, s = 1, color = '#3E9BD6') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-22 -30 H22 L28 32 H8 L0 -2 L-8 32 H-28Z" fill="${color}" stroke="#FFFDF6" stroke-width="4"/>
    <path d="M-22 -30 H22" stroke="#FFFDF6" stroke-width="5"/>
  </g>`;
}

function cap(x, y, s = 1, color = '#F8CE6B') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-26 6 C-26 -30 26 -30 26 6Z" fill="${color}"/>
    <path d="M-26 1 C-14 -9 14 -9 26 1" stroke="#FFFDF6" stroke-width="3" fill="none" opacity=".55"/>
    <rect x="-36" y="3" width="72" height="12" rx="6" fill="${color}"/>
    <rect x="-36" y="9" width="72" height="6" rx="3" fill="#22314B" opacity=".12"/>
    <circle cx="0" cy="-22" r="5" fill="#FFFDF6" opacity=".7"/>
  </g>`;
}

function chicken(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="0" rx="29" ry="25" fill="#FFFDF6"/>
    <circle cx="22" cy="-20" r="16" fill="#FFFDF6"/>
    <path d="M16 -36 L22 -50 L28 -36Z" fill="#E2643B"/>
    <path d="M36 -24 L48 -20 L36 -15Z" fill="#F8CE6B"/>
    <circle cx="27" cy="-22" r="2.6" fill="#22314B"/>
    <path d="M-10 23 V34 M8 23 V34" stroke="#F2B04A" stroke-width="4" stroke-linecap="round"/>
    <path d="M-29 -2 C-44 -10 -44 12 -27 9" stroke="#FFFDF6" stroke-width="10" fill="none" stroke-linecap="round"/>
  </g>`;
}

function pan(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M74 -6 L148 -28" stroke="#3B4C6E" stroke-width="15" stroke-linecap="round"/>
    <ellipse cx="0" cy="2" rx="76" ry="30" fill="#3B4C6E"/>
    <ellipse cx="0" cy="-4" rx="76" ry="30" fill="#4C5F86"/>
    <ellipse cx="0" cy="-4" rx="60" ry="21" fill="#3B4C6E" opacity=".7"/>
    <circle cx="-32" cy="-10" r="26" fill="#F6C963" stroke="#E0A93F" stroke-width="3"/>
    <circle cx="20" cy="-6" r="26" fill="#F6C963" stroke="#E0A93F" stroke-width="3"/>
    <circle cx="-4" cy="-28" r="24" fill="#F8CE6B" stroke="#E0A93F" stroke-width="3"/>
    <path d="M-20 -34 A18 18 0 0 1 12 -38" stroke="#FFF8E8" stroke-width="4" fill="none" opacity=".7"/>
  </g>`;
}

function teapot(x, y, s = 1, color = '#8FD3EE') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="36" rx="46" ry="10" fill="#DDE7F0"/>
    <path d="M-40 -14 C-40 -46 40 -46 40 -14 C40 16 -40 16 -40 -14Z" fill="${color}"/>
    <path d="M-40 -8 C-64 -12 -66 12 -44 14" stroke="${color}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M40 -6 C60 0 58 16 38 12" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="-14" y="-50" width="28" height="12" rx="6" fill="#FFFDF6"/>
    <path d="M-6 -54 C-16 -68 2 -70 -2 -82" stroke="#FFFDF6" stroke-width="6" fill="none" opacity=".85" stroke-linecap="round"/>
  </g>`;
}

function house(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <rect x="-86" y="-10" width="172" height="98" rx="10" fill="#FFF8E8"/>
    <path d="M-104 -8 L0 -88 L104 -8Z" fill="#E77B62"/>
    <path d="M-104 -8 L0 -88 L104 -8" fill="none" stroke="#FFFDF6" stroke-width="5"/>
    <rect x="-18" y="36" width="36" height="52" rx="6" fill="#C68B67"/>
    <circle cx="9" cy="62" r="3" fill="#F8CE6B"/>
    <path d="M-66 40 V20 A17 17 0 0 1 -32 20 V40Z" fill="#8FD3EE"/>
    <path d="M32 40 V20 A17 17 0 0 1 66 20 V40Z" fill="#8FD3EE"/>
    <path d="M-49 6 V42 M-66 24 H-32 M49 6 V42 M32 24 H66" stroke="#FFFDF6" stroke-width="4"/>
  </g>`;
}

function spinner(x, y, r, p) {
  let wedges = '';
  for (let i = 0; i < 8; i += 1) {
    const a1 = (i * Math.PI) / 4 - Math.PI / 2;
    const a2 = ((i + 1) * Math.PI) / 4 - Math.PI / 2;
    wedges += `<path d="M${x} ${y} L${x + r * Math.cos(a1)} ${y + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${x + r * Math.cos(a2)} ${y + r * Math.sin(a2)}Z" fill="${i < 3 ? p.accent : '#FFF8E8'}" stroke="#FFFDF6" stroke-width="4"/>`;
  }
  return `<g filter="url(#soft)">${wedges}
    <circle cx="${x}" cy="${y}" r="15" fill="#22314B"/>
    <path d="M${x + 6} ${y - 6} L${x + r * 0.9} ${y - r * 0.5}" stroke="#22314B" stroke-width="8" stroke-linecap="round"/>
    <circle cx="${x + r * 0.9}" cy="${y - r * 0.5}" r="7" fill="#E2643B"/>
  </g>`;
}

function compassRose(x, y, s = 1, color = '#3E9BD6') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <circle r="44" fill="#FFFDF6"/>
    <circle r="44" fill="none" stroke="${color}" stroke-width="5"/>
    <path d="M0 -34 L11 0 L0 34 L-11 0Z" fill="${color}"/>
    <path d="M-34 0 L0 -11 L34 0 L0 11Z" fill="#F2853C" opacity=".8"/>
    <text x="0" y="-52" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-size="19" font-weight="900" fill="${color}">N</text>
  </g>`;
}

function shell(x, y, s = 1, color = '#E77B62') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M0 17 C-24 17 -28 -8 -18 -20 C-9 -31 9 -31 18 -20 C28 -8 24 17 0 17Z" fill="${color}"/>
    <path d="M0 15 V-16 M-10 13 L-13 -12 M10 13 L13 -12" stroke="#FFF8E8" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function blockWall(x, y, s = 1) {
  const w = 56;
  const h = 34;
  let out = '';
  [4, 3, 2, 1].forEach((n, r) => {
    for (let i = 0; i < n; i += 1) {
      const cx = (i - (n - 1) / 2) * (w + 4);
      const cy = -r * (h + 4);
      out += `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="7" fill="${r % 2 ? '#F8CE6B' : '#F2B04A'}" stroke="#FFFDF6" stroke-width="3"/>`;
    }
  });
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">${out}</g>`;
}

function magicGrid(x, y, cell = 54, digits = ['8', '1', '6', '3', '5', '7', '4', '9', '2']) {
  let out = `<rect x="${-cell * 1.5 - 11}" y="${-cell * 1.5 - 11}" width="${cell * 3 + 22}" height="${cell * 3 + 22}" rx="20" fill="#E7D7C8"/>`;
  digits.forEach((d, i) => {
    const cx = (i % 3 - 1) * cell;
    const cy = (Math.floor(i / 3) - 1) * cell;
    out += `<rect x="${cx - cell / 2 + 3}" y="${cy - cell / 2 + 3}" width="${cell - 6}" height="${cell - 6}" rx="10" fill="#FFF8E8"/>
      <text x="${cx}" y="${cy + cell * 0.19}" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-weight="900" font-size="${cell * 0.52}" fill="#22314B">${d}</text>`;
  });
  return `<g transform="translate(${x},${y})" filter="url(#soft)">${out}</g>`;
}

function hotel(x, y, s = 1) {
  let windows = '';
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      windows += `<rect x="${-66 + c * 36}" y="${-72 + r * 34}" width="24" height="24" rx="5" fill="${(r + c) % 3 === 0 ? '#F8CE6B' : '#8FD3EE'}"/>`;
    }
  }
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <rect x="-92" y="-120" width="184" height="228" rx="12" fill="#FFF8E8"/>
    <rect x="-92" y="-120" width="184" height="40" rx="12" fill="#3E9BD6"/>
    <text x="0" y="-92" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-size="25" font-weight="900" fill="#FFFDF6">HOTEL</text>
    ${windows}
    <rect x="-26" y="66" width="52" height="42" rx="8" fill="#C68B67"/>
  </g>`;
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
  'article-river-crossing': () => {
    const p = P.orange;
    return card(p, {
      back: `${bits(p)}${mathGlyph(790, 262, '?', 66, p.accent, 0.16, 8)}`,
      front: `
        <ellipse cx="480" cy="528" rx="296" ry="54" fill="#8FD3EE" opacity=".5"/>
        ${kid(212, 566, 0.7, { shirt: '#E77B62', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${wolf(316, 496, 0.78)}
        ${sheep(448, 492, 0.86)}
        ${cabbage(576, 500, 0.88)}
        ${boat(716, 516, 0.82)}
        ${tag(806, 408, 96, 44, '7', '#F8CE6B', '#8A5A1E', 30)}
        ${star(628, 268, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-outfit-combos': () => {
    const p = P.orange;
    return card(p, {
      back: `${bits(p)}${mathGlyph(186, 300, '×', 50, p.accent, 0.2, -8)}`,
      front: `
        ${shirt(292, 456, 0.95, '#E77B62')}
        ${shirt(398, 438, 0.95, '#3FA983')}
        ${shirt(504, 456, 0.95, '#3E9BD6')}
        ${pants(350, 556, 0.86, '#3B4C6E')}
        ${pants(450, 556, 0.86, '#C68B67')}
        ${cap(600, 512, 0.8, '#F8CE6B')}
        ${cap(682, 528, 0.8, '#B8A5E8')}
        ${kid(852, 598, 0.6, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'girl', pack: '#8B78D8' })}
        ${tag(704, 386, 240, 50, '3×2×2=12', '#F8CE6B', '#8A5A1E', 26)}
        ${star(720, 286, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-place-value': () => {
    const p = P.sky;
    return card(p, {
      back: `${bits(p)}${mathGlyph(806, 288, '10', 56, p.accent, 0.16, 8)}`,
      front: `
        ${abacus(258, 470, 0.95)}
        ${numberTile(524, 414, 86, '3', '#F2853C')}
        ${numberTile(624, 414, 86, '0', '#3FA983')}
        ${numberTile(724, 414, 86, '5', '#3E9BD6')}
        ${tag(524, 490, 88, 34, '100', '#FFFDF6', '#22314B', 22)}
        ${tag(624, 490, 88, 34, '10', '#FFFDF6', '#22314B', 22)}
        ${tag(724, 490, 88, 34, '1', '#FFFDF6', '#22314B', 22)}
        ${tag(624, 560, 236, 46, '＝ 305', '#F8CE6B', '#8A5A1E', 28)}
        ${kid(842, 592, 0.66, { shirt: '#3E9BD6', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${star(430, 272, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-triangle-strength': () => {
    const p = P.sky;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 296, '△', 64, p.accent, 0.18, 6)}`,
      front: `
        <g transform="translate(392, 476)">
          <path d="M0 -116 L104 60 L-104 60Z" fill="#F8CE6B" opacity=".22"/>
          <path d="M0 -116 L104 60 L-104 60Z" fill="none" stroke="#E8AE3C" stroke-width="16" stroke-linejoin="round"/>
          <circle cx="0" cy="-116" r="10" fill="#E2643B"/>
          <circle cx="104" cy="60" r="10" fill="#E2643B"/>
          <circle cx="-104" cy="60" r="10" fill="#E2643B"/>
        </g>
        <g transform="translate(690, 462) rotate(15)">
          <path d="M-68 -68 H68 V68 H-68Z" fill="none" stroke="#B8A5E8" stroke-width="13" stroke-linejoin="round" opacity=".85"/>
          <path d="M-68 -68 H68 V68 H-68Z" fill="none" stroke="#FFFDF6" stroke-width="4" stroke-dasharray="8 7"/>
        </g>
        ${ruler(244, 566, 0.82, -8)}
        ${protractor(824, 540, 0.78, 6)}
        ${star(640, 274, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-infinity-hotel': () => {
    const p = P.sky;
    return card(p, {
      back: `${bits(p)}${mathGlyph(692, 360, '∞', 104, p.accent2, 0.85, 6)}`,
      front: `
        ${hotel(392, 468, 0.94)}
        ${key(752, 500, 0.68, 16)}
        ${numberTile(760, 402, 62, '∞', '#8B78D8', '#FFF8E8', 8)}
        ${kid(858, 592, 0.62, { shirt: '#3E9BD6', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(660, 262, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-sports-math': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${mathGlyph(780, 288, '⏱', 58, p.accent, 0.16, 8)}`,
      front: `
        <g transform="translate(470, 512)">
          <ellipse rx="242" ry="64" fill="none" stroke="#E77B62" stroke-width="14" opacity=".5"/>
          <ellipse rx="176" ry="38" fill="none" stroke="#FFFDF6" stroke-width="6" stroke-dasharray="14 10"/>
        </g>
        ${clock(300, 402, 56, p)}
        ${trophy(602, 442, 0.92)}
        ${flag(748, 452, 0.9)}
        ${tag(470, 584, 152, 46, '4 km/h', '#F8CE6B', '#8A5A1E', 24)}
        ${star(700, 272, 8, p.butter, 0.85)}`,
      decor: greenBits(p),
    });
  },
  'article-map-scale': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${mathGlyph(206, 276, '1:10000', 28, p.accent, 0.22, -8)}`,
      front: `
        <g transform="translate(400, 476) rotate(-6)" filter="url(#soft)">
          <rect x="-152" y="-112" width="304" height="224" rx="14" fill="#FFF4D6"/>
          <path d="M-152 -84 H152" stroke="#F2D49B" stroke-width="8"/>
          <path d="M-118 -56 C-40 -16 18 -86 88 -38 C118 -18 108 38 58 58 C-10 86 -68 38 -118 58" fill="none" stroke="#E2643B" stroke-width="5" stroke-dasharray="10 8"/>
          <path d="M88 -44 L112 -56 M112 -44 L88 -56" stroke="#E2643B" stroke-width="6" stroke-linecap="round"/>
          ${tree(-86, 42, 0.48, p)}
        </g>
        ${compassRose(742, 396, 0.92)}
        ${ruler(660, 574, 0.86, -12)}
        ${magnifier(252, 566, 0.55, -18)}
        ${star(704, 258, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-building-geometry': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${mathGlyph(196, 292, '△', 58, p.accent, 0.18, -8)}`,
      front: `
        ${house(420, 466, 0.98)}
        ${ruler(206, 566, 0.86, -8)}
        ${protractor(768, 528, 0.86, 10)}
        ${tag(470, 592, 132, 44, '24 m²', '#F8CE6B', '#8A5A1E', 24)}
        ${star(704, 262, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-game-fairness': () => {
    const p = P.mint;
    return card(p, {
      back: `${bits(p)}${mathGlyph(792, 274, '½', 62, p.accent, 0.2, 8)}`,
      front: `
        ${spinner(354, 452, 116, p)}
        ${dice(646, 452, 0.95, 3, -10)}
        ${dice(730, 512, 0.85, 4, 8)}
        ${balance(818, 372, 0.62, -5, p)}
        ${tag(632, 578, 148, 44, '3/8', '#F8CE6B', '#8A5A1E', 28)}
        ${star(560, 264, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-zu-chongzhi': () => {
    const p = P.lavender;
    const R = 128;
    const R2 = 116;
    const poly = Array.from({ length: 12 }, (_, i) => `${(Math.cos((i * Math.PI) / 6 - Math.PI / 2) * R2).toFixed(1)},${(Math.sin((i * Math.PI) / 6 - Math.PI / 2) * R2).toFixed(1)}`).join(' ');
    return card(p, {
      back: `${bits(p)}${scroll(786, 300, 0.52)}`,
      front: `
        <g transform="translate(430, 438)">
          <circle r="${R}" fill="#FFF6E6" stroke="#8B78D8" stroke-width="7"/>
          <polygon points="${poly}" fill="#C4B0E8" opacity=".42" stroke="#8B78D8" stroke-width="5"/>
          <path d="M-${R} 0 H${R}" stroke="#E2643B" stroke-width="4" stroke-dasharray="9 7"/>
          <circle r="5" fill="#E2643B"/>
        </g>
        ${abacus(762, 474, 0.8)}
        ${tag(292, 552, 152, 46, '355/113', '#F8CE6B', '#8A5A1E', 24)}
        ${kid(212, 592, 0.64, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'boy', cap: '#F8CE6B' })}
        ${star(600, 268, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-gauss-sum': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 258, 'Σ', 88, p.accent2, 0.28, 6)}`,
      front: `
        <g transform="translate(462, 418)" filter="url(#soft)">
          <rect x="-252" y="-130" width="504" height="250" rx="18" fill="#3B5C4A"/>
          <rect x="-252" y="-130" width="504" height="250" rx="18" fill="none" stroke="#C68B67" stroke-width="16"/>
          <text x="0" y="-46" text-anchor="middle" font-family="Georgia, serif" font-size="50" font-weight="700" fill="#FFFDF6">1+2+3+…+100</text>
          <text x="0" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="62" font-weight="700" fill="#F8CE6B">= 5050</text>
        </g>
        ${kid(828, 592, 0.7, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${numberTile(196, 556, 50, '50', '#F8CE6B', '#8A5A1E', -8)}
        ${star(200, 350, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-ancient-civilizations': () => {
    const p = P.lavender;
    return card(p, {
      back: `${bits(p)}${cloud(250, 250, 0.7, '#FFFDF6', 0.6)}`,
      front: `
        ${pyramid(370, 506, 1.7)}
        ${scroll(640, 510, 0.6)}
        <g transform="translate(772, 516)" filter="url(#soft)">
          <rect x="-62" y="-46" width="124" height="92" rx="10" fill="#E7D7C8"/>
          <path d="M-44 -24 H-18 M-44 0 H-24 M-44 24 H-30" stroke="#C9B49F" stroke-width="6" stroke-linecap="round"/>
          <path d="M8 -22 L22 -28 L22 -10 M8 6 L26 0 L26 20 M8 30 L20 26" stroke="#C9B49F" stroke-width="5" stroke-linecap="round"/>
        </g>
        ${abacus(540, 566, 0.62)}
        ${kid(214, 592, 0.62, { shirt: '#8B78D8', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(528, 268, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-deduction': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(500, 296, '→', 58, p.accent, 0.22, 0)}`,
      front: `
        ${talk(316, 386, 216, 84, 'P → Q')}
        ${talk(322, 512, 150, 70, 'P', '#F8CE6B', '#8A5A1E')}
        ${talk(650, 386, 190, 84, 'Q ?')}
        ${gear(786, 512, 34, 8, '#8B78D8')}
        ${speechBubble(586, 552, 118, 76, '#FFFDF6', 'check')}
        ${kid(878, 596, 0.6, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${star(560, 248, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-sort-and-classify': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(772, 276, '∪', 60, p.accent, 0.18, 8)}`,
      front: `
        <g transform="translate(392, 458)">
          <circle r="124" fill="#F2853C" opacity=".18" stroke="#F2853C" stroke-width="5"/>
        </g>
        <g transform="translate(568, 458)">
          <circle r="124" fill="#3E9BD6" opacity=".16" stroke="#3E9BD6" stroke-width="5"/>
        </g>
        ${shell(340, 418, 0.8, '#E77B62')}
        ${shell(392, 508, 0.72, '#E77B62')}
        ${shell(500, 448, 0.74, '#B8A5E8')}
        ${shell(640, 410, 0.8, '#F2B04A')}
        ${shell(612, 512, 0.7, '#F2B04A')}
        ${kid(852, 594, 0.62, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'girl', pack: '#3E9BD6' })}
        ${star(700, 268, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-chicken-rabbit': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(768, 280, '35', 40, p.accent, 0.2, 6)}`,
      front: `
        ${rabbit(376, 486, 1.02)}
        ${chicken(268, 520, 0.92)}
        ${numberTile(614, 408, 60, '35', '#F8CE6B', '#8A5A1E', -6)}
        ${numberTile(700, 478, 60, '94', '#3E9BD6', '#FFF8E8', 7)}
        ${kid(828, 592, 0.68, { shirt: '#E8AE3C', pants: '#3B4C6E', style: 'boy', cap: '#F2853C' })}
        ${star(560, 268, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-many-ways': () => {
    const p = P.butter;
    return card(p, {
      back: `${bits(p)}${mathGlyph(196, 288, '14', 46, p.accent, 0.18, -8)}`,
      front: `
        <g transform="translate(420, 448)" filter="url(#soft)">
          <rect x="-136" y="-136" width="272" height="272" rx="14" fill="#FFFDF6" stroke="#E8AE3C" stroke-width="6"/>
          ${[0, 1, 2, 3].map((i) => `<path d="M${-136 + (i * 272) / 3} -136 V136 M-136 ${-136 + (i * 272) / 3} H136" stroke="#DDE7F0" stroke-width="3"/>`).join('')}
          <rect x="-136" y="-136" width="272" height="272" rx="10" fill="none" stroke="#E77B62" stroke-width="8"/>
          <rect x="-90.7" y="-90.7" width="181.3" height="181.3" rx="8" fill="none" stroke="#3FA983" stroke-width="8"/>
          <rect x="-45.3" y="-45.3" width="90.7" height="90.7" rx="6" fill="none" stroke="#3E9BD6" stroke-width="8"/>
        </g>
        ${tag(732, 408, 116, 46, '14', '#F8CE6B', '#8A5A1E', 30)}
        ${magnifier(768, 540, 0.6, -12)}
        ${star(656, 264, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-shape-reasoning': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${mathGlyph(704, 300, '3D', 40, p.ink, 0.12, 6)}`,
      front: `
        ${blockWall(348, 548, 0.92)}
        ${netCube(700, 476, 0.74)}
        ${magnifier(238, 436, 0.55, -14)}
        ${tag(700, 580, 130, 44, '11', '#F8CE6B', '#8A5A1E', 28)}
        ${kid(852, 594, 0.58, { shirt: '#E77B62', pants: '#3B4C6E', style: 'boy', cap: '#3E9BD6' })}
        ${star(590, 264, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-pancake-puzzle': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${mathGlyph(790, 286, '⏳', 54, p.accent, 0.16, 8)}`,
      front: `
        ${pan(392, 486, 0.96)}
        ${teapot(688, 468, 0.84)}
        ${clock(828, 380, 44, p)}
        ${tag(560, 580, 136, 44, '9 min', '#F8CE6B', '#8A5A1E', 24)}
        ${star(600, 264, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
  'article-magic-square': () => {
    const p = P.rose;
    return card(p, {
      back: `${bits(p)}${mathGlyph(760, 262, '15', 44, p.accent, 0.2, 8)}`,
      front: `
        ${magicGrid(414, 448, 56)}
        ${tag(716, 392, 108, 46, '15', '#F8CE6B', '#8A5A1E', 30)}
        ${scroll(778, 528, 0.5)}
        ${kid(216, 594, 0.62, { shirt: '#E77B62', pants: '#3B4C6E', style: 'girl', pack: '#F8CE6B' })}
        ${star(644, 268, 8, p.butter, 0.8)}`,
      decor: greenBits(p),
    });
  },
};