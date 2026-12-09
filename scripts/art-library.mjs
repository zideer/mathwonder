/**
 * MathWonder illustration kit.
 * A small vector "clay world" language shared by every scene: floating islands,
 * soft gradients, chunky props and two kid explorers. Everything is drawn from
 * scratch and rendered to WebP at build time.
 */

export const palettes = {
  hero: {
    sky1: '#FFF8E8', sky2: '#DDF1FB', accent: '#F2853C', accent2: '#3E9BD6',
    grass1: '#B6E8BF', grass2: '#5FC08F', earth1: '#F1C393', earth2: '#C68B67',
    ink: '#22314B', lavender: '#B8A5E8', butter: '#F8CE6B', mint: '#79CFB2',
  },
  orange: {
    sky1: '#FFF6E6', sky2: '#FBE3CD', accent: '#F2853C', accent2: '#E2643B',
    grass1: '#B9E8C2', grass2: '#63BF8F', earth1: '#F0C094', earth2: '#C38765',
    ink: '#22314B', lavender: '#C4B0E8', butter: '#F8CE6B', mint: '#7ED0B4',
  },
  sky: {
    sky1: '#F4FBFF', sky2: '#D6EDFA', accent: '#3E9BD6', accent2: '#2F7FB8',
    grass1: '#B9E8C2', grass2: '#5FC08F', earth1: '#F1C393', earth2: '#C68B67',
    ink: '#22314B', lavender: '#B8A5E8', butter: '#F8CE6B', mint: '#7ED0B4',
  },
  mint: {
    sky1: '#F7FCEC', sky2: '#DDF2E4', accent: '#3FA983', accent2: '#2F8A6B',
    grass1: '#C6EDBC', grass2: '#6CC58C', earth1: '#F2C99A', earth2: '#C78F69',
    ink: '#22314B', lavender: '#B8A5E8', butter: '#F6C963', mint: '#8AD6C0',
  },
  lavender: {
    sky1: '#FBF7FF', sky2: '#E7E0FA', accent: '#8B78D8', accent2: '#6E5BC4',
    grass1: '#BFE7D3', grass2: '#68C39B', earth1: '#EFC29B', earth2: '#C1876A',
    ink: '#22314B', lavender: '#B8A5E8', butter: '#F8CE6B', mint: '#82D2B6',
  },
  butter: {
    sky1: '#FFFBEA', sky2: '#F8EBC6', accent: '#E8AE3C', accent2: '#C98A22',
    grass1: '#C4EAB8', grass2: '#6BC48A', earth1: '#F1C393', earth2: '#C68B67',
    ink: '#22314B', lavender: '#B8A5E8', butter: '#F8CE6B', mint: '#7ED0B4',
  },
  rose: {
    sky1: '#FFF6F3', sky2: '#FAE0DB', accent: '#E77B62', accent2: '#C95A4A',
    grass1: '#BDE8C5', grass2: '#60BF92', earth1: '#F0C094', earth2: '#C0846A',
    ink: '#22314B', lavender: '#C0AAE8', butter: '#F8CE6B', mint: '#7ED0B4',
  },
};

const FONT = "'Arial Rounded MT Bold','Trebuchet MS','Segoe UI',Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

export function svgDoc(w, h, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${body}</svg>`;
}

export function baseDefs(p) {
  return `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#FFE9AE" stop-opacity=".95"/>
      <stop offset="1" stop-color="#FFE9AE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.grass1}"/><stop offset="1" stop-color="${p.grass2}"/>
    </linearGradient>
    <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.earth1}"/><stop offset="1" stop-color="${p.earth2}"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.accent}"/><stop offset="1" stop-color="${p.accent2}"/>
    </linearGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="200%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="9"/>
      <feOffset dy="9" result="off"/>
      <feComponentTransfer><feFuncA type="linear" slope=".16"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
}

export function cloud(x, y, s = 1, color = '#FFFDF6', opacity = 0.9) {
  return `<g transform="translate(${x},${y}) scale(${s})" opacity="${opacity}">
    <ellipse cx="0" cy="0" rx="70" ry="24" fill="${color}"/>
    <circle cx="-38" cy="-12" r="24" fill="${color}"/>
    <circle cx="4" cy="-22" r="30" fill="${color}"/>
    <circle cx="42" cy="-8" r="20" fill="${color}"/>
  </g>`;
}

export function star(x, y, r, color = '#F8CE6B', opacity = 1) {
  const k = r * 0.24;
  return `<path d="M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z" fill="${color}" opacity="${opacity}"/>`;
}

export function mathGlyph(x, y, glyph, size = 40, color = '#22314B', opacity = 0.16, rotate = 0) {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="800" fill="${color}" opacity="${opacity}" transform="rotate(${rotate} ${x} ${y})" text-anchor="middle">${glyph}</text>`;
}

export function backdrop(p, w = 960, h = 720, opts = {}) {
  const sun = opts.sun ?? [w * 0.82, h * 0.18];
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    <circle cx="${sun[0]}" cy="${sun[1]}" r="${Math.min(w, h) * 0.34}" fill="url(#sunGlow)"/>
    <circle cx="${sun[0]}" cy="${sun[1]}" r="${Math.min(w, h) * 0.075}" fill="${p.butter}" opacity=".85"/>
    <circle cx="${sun[0]}" cy="${sun[1]}" r="${Math.min(w, h) * 0.075}" fill="#fff" opacity=".18"/>
    ${cloud(w * 0.13, h * 0.17, 0.85)}
    ${cloud(w * 0.76, h * 0.34, 0.55, '#FFFFFF', 0.58)}
    ${cloud(w * 0.42, h * 0.1, 0.42, '#FFFFFF', 0.5)}
    <ellipse cx="${w / 2}" cy="${h + 25}" rx="${w * 0.78}" ry="120" fill="${p.mint}" opacity=".16"/>
    <ellipse cx="${w * 0.18}" cy="${h + 40}" rx="${w * 0.34}" ry="100" fill="${p.butter}" opacity=".18"/>
    <ellipse cx="${w * 0.86}" cy="${h + 20}" rx="${w * 0.3}" ry="95" fill="${p.lavender}" opacity=".16"/>
    ${star(w * 0.2, h * 0.3, 9, p.butter, 0.75)}
    ${star(w * 0.68, h * 0.16, 7, p.accent, 0.55)}
    ${star(w * 0.88, h * 0.47, 8, p.lavender, 0.7)}
    ${mathGlyph(w * 0.1, h * 0.52, '+', 46, p.ink, 0.12, -12)}
    ${mathGlyph(w * 0.91, h * 0.62, '×', 44, p.ink, 0.12, 14)}
    ${mathGlyph(w * 0.74, h * 0.76, '÷', 34, p.ink, 0.1, -8)}`;
}

export function island(cx, topY, rx = 300, p, opts = {}) {
  const scaleY = opts.scaleY ?? 1;
  const ry = opts.ry ?? 48;
  const body = `<g transform="translate(${cx},${topY})" filter="url(#soft)">
    <ellipse cx="0" cy="${ry + 4}" rx="${rx * 0.94}" ry="${ry * 0.72}" fill="${p.earth2}" opacity=".18"/>
    <path d="M${-rx} 0
      C${-rx - 12} ${70 * scaleY} ${-rx + 34} ${120 * scaleY} ${-rx + 96} ${152 * scaleY}
      C${-rx + 160} ${188 * scaleY} ${-rx * 0.34} ${212 * scaleY} 0 ${212 * scaleY}
      C${rx * 0.34} ${212 * scaleY} ${rx - 160} ${188 * scaleY} ${rx - 96} ${152 * scaleY}
      C${rx - 34} ${120 * scaleY} ${rx + 12} ${70 * scaleY} ${rx} 0
      C${rx * 0.58} ${38 * scaleY} ${-rx * 0.58} ${38 * scaleY} ${-rx} 0Z" fill="url(#earth)"/>
    <path d="M${-rx + 54} ${128 * scaleY} C${-rx + 116} ${158 * scaleY} ${-rx + 150} ${150 * scaleY} ${-rx + 176} ${134 * scaleY}"
      stroke="${p.earth2}" stroke-width="12" stroke-linecap="round" opacity=".35"/>
    <path d="M${rx - 150} ${98 * scaleY} C${rx - 100} ${132 * scaleY} ${rx - 62} ${140 * scaleY} ${rx - 28} ${136 * scaleY}"
      stroke="${p.earth2}" stroke-width="10" stroke-linecap="round" opacity=".3"/>
    <path d="M${-46} ${196 * scaleY} q 16 ${44 * scaleY} 34 ${10 * scaleY}" fill="none" stroke="${p.earth2}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="${rx * 0.56}" cy="${168 * scaleY}" r="7" fill="${p.earth2}" opacity=".5"/>
    <circle cx="${-rx * 0.62}" cy="${180 * scaleY}" r="5" fill="${p.earth2}" opacity=".45"/>
    <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#grass)"/>
    <ellipse cx="${-rx * 0.18}" cy="${-ry * 0.34}" rx="${rx * 0.5}" ry="${ry * 0.28}" fill="#FFF" opacity=".18"/>
    <path d="M${-rx * 0.98} 0 C${-rx * 0.6} ${ry * 0.62} ${rx * 0.6} ${ry * 0.62} ${rx * 0.98} 0" fill="${p.grass2}" opacity=".45"/>
  </g>`;
  return body;
}

export function floatingRock(x, y, s = 1, p) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-34 0 C-40 22 -18 36 0 38 C18 36 40 22 34 0 C18 10 -18 10 -34 0Z" fill="url(#earth)"/>
    <ellipse cx="0" cy="0" rx="34" ry="10" fill="url(#grass)"/>
  </g>`;
}

export function tree(x, y, s = 1, p, color = null) {
  const leaf = color ?? p.mint;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="30" ry="7" fill="${p.ink}" opacity=".1"/>
    <rect x="-7" y="-46" width="14" height="48" rx="7" fill="${p.earth2}"/>
    <circle cx="-18" cy="-62" r="25" fill="${leaf}"/>
    <circle cx="18" cy="-60" r="23" fill="${leaf}"/>
    <circle cx="0" cy="-82" r="28" fill="${leaf}"/>
    <circle cx="-6" cy="-88" r="5" fill="#fff" opacity=".35"/>
  </g>`;
}

export function bush(x, y, s = 1, color = '#6BC58D') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="42" ry="12" fill="rgba(34,49,75,.08)"/>
    <circle cx="-24" cy="-12" r="18" fill="${color}"/>
    <circle cx="0" cy="-22" r="24" fill="${color}"/>
    <circle cx="25" cy="-12" r="17" fill="${color}"/>
    <circle cx="-3" cy="-30" r="5" fill="#fff" opacity=".3"/>
  </g>`;
}

export function flower(x, y, s = 1, color = '#F2853C') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0 0 L0 -30" stroke="#4FA97D" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="-38" r="8" fill="${color}"/>
    <circle cx="0" cy="-46" r="6" fill="${color}" opacity=".9"/>
    <circle cx="-8" cy="-42" r="6" fill="${color}" opacity=".9"/>
    <circle cx="8" cy="-42" r="6" fill="${color}" opacity=".9"/>
    <circle cx="0" cy="-38" r="4" fill="#F8CE6B"/>
  </g>`;
}

export function kid(x, y, s = 1, opts = {}) {
  const shirt = opts.shirt ?? '#F2853C';
  const pants = opts.pants ?? '#2F4A6B';
  const skin = opts.skin ?? '#F6C39C';
  const hair = opts.hair ?? '#3B2B2B';
  const style = opts.style ?? 'girl';
  const pack = opts.pack
    ? `<rect x="-34" y="-88" width="20" height="46" rx="9" fill="${opts.pack}"/><rect x="-34" y="-80" width="20" height="10" fill="#fff" opacity=".2"/>`
    : '';
  const hairBack = style === 'girl'
    ? `<circle cx="-24" cy="-132" r="10" fill="${hair}"/><circle cx="24" cy="-132" r="10" fill="${hair}"/>`
    : '';
  const cap = style === 'boy'
    ? `<path d="M-28 -132 C-24 -152 24 -154 30 -132 C18 -126 -16 -126 -28 -132Z" fill="${opts.cap ?? '#3E9BD6'}"/>
       <path d="M13 -134 C30 -136 38 -130 40 -124 C30 -123 20 -126 13 -129Z" fill="${opts.cap ?? '#3E9BD6'}"/>`
    : '';
  const hat = opts.hat
    ? `<path d="M-34 -138 C-30 -150 30 -150 34 -138 C20 -130 -20 -130 -34 -138Z" fill="#E8AE3C"/>
       <ellipse cx="0" cy="-136" rx="48" ry="8" fill="#E8AE3C"/><rect x="-22" y="-150" width="44" height="14" rx="7" fill="#F6D98A"/>`
    : '';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="3" rx="36" ry="8" fill="${pants}" opacity=".14"/>
    ${pack}
    <rect x="-20" y="-46" width="16" height="42" rx="8" fill="${pants}"/>
    <rect x="4" y="-46" width="16" height="42" rx="8" fill="${pants}"/>
    <rect x="-27" y="-8" width="24" height="11" rx="5" fill="${opts.shoes ?? '#E2643B'}"/>
    <rect x="3" y="-8" width="24" height="11" rx="5" fill="${opts.shoes ?? '#E2643B'}"/>
    <rect x="-27" y="-92" width="54" height="54" rx="20" fill="${shirt}"/>
    <rect x="-27" y="-92" width="54" height="15" rx="7" fill="#fff" opacity=".16"/>
    <rect x="-38" y="-86" width="13" height="38" rx="6" fill="${shirt}" transform="rotate(12 -31 -66)"/>
    <rect x="25" y="-86" width="13" height="38" rx="6" fill="${shirt}" transform="rotate(-12 31 -66)"/>
    <circle cx="-38" cy="-48" r="7" fill="${skin}"/>
    <circle cx="38" cy="-48" r="7" fill="${skin}"/>
    <circle cx="0" cy="-116" r="28" fill="${skin}"/>
    ${hairBack}
    <path d="M-28 -120 C-26 -148 26 -149 29 -119 C18 -128 -8 -134 -28 -120Z" fill="${hair}"/>
    ${cap}
    ${hat}
    <circle cx="-10" cy="-115" r="3" fill="#22314B"/>
    <circle cx="10" cy="-115" r="3" fill="#22314B"/>
    <circle cx="-17" cy="-105" r="4" fill="#F09A86" opacity=".6"/>
    <circle cx="17" cy="-105" r="4" fill="#F09A86" opacity=".6"/>
    <path d="M-6 -103 Q0 -97 6 -103" fill="none" stroke="#9A5A44" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}

export function owl(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="34" ry="38" fill="#B08A62"/>
    <ellipse cx="0" cy="10" rx="24" ry="24" fill="#F6E2C4"/>
    <path d="M-34 -20 L-38 -48 L-16 -32Z" fill="#B08A62"/>
    <path d="M34 -20 L38 -48 L16 -32Z" fill="#B08A62"/>
    <circle cx="-13" cy="-8" r="12" fill="#FFFDF6"/><circle cx="13" cy="-8" r="12" fill="#FFFDF6"/>
    <circle cx="-11" cy="-7" r="5" fill="#22314B"/><circle cx="11" cy="-7" r="5" fill="#22314B"/>
    <path d="M0 2 L-7 12 L7 12Z" fill="#F2A23A"/>
    <circle cx="-13" cy="-15" r="3" fill="#fff" opacity=".7"/><circle cx="13" cy="-15" r="3" fill="#fff" opacity=".7"/>
    <path d="M-16 24 Q0 34 16 24" fill="none" stroke="#8A6646" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

export function magnifier(x, y, s = 1, rot = 0, color = '#22314B') {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <circle cx="0" cy="0" r="42" fill="#E8F6FD" opacity=".72"/>
    <circle cx="0" cy="0" r="42" fill="none" stroke="${color}" stroke-width="13"/>
    <path d="M-24 -18 A30 30 0 0 1 -2 -32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65"/>
    <rect x="28" y="28" width="66" height="18" rx="9" transform="rotate(40 28 28)" fill="${color}"/>
    <rect x="30" y="30" width="66" height="7" rx="3.5" transform="rotate(40 28 28)" fill="#F2853C" opacity=".9"/>
  </g>`;
}

export function numberTile(x, y, size = 80, label = '3', fill = '#F2853C', color = '#FFF8E8', rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#soft)">
    <rect x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" rx="${size * 0.26}" fill="${fill}"/>
    <rect x="${-size / 2 + 5}" y="${-size / 2 + 5}" width="${size - 10}" height="${size * 0.34}" rx="${size * 0.16}" fill="#FFF" opacity=".2"/>
    <text x="0" y="${size * 0.2}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${size * 0.6}" fill="${color}">${label}</text>
  </g>`;
}

export function fractionPie(cx, cy, r, den, num, color = '#F2853C', empty = '#FFF3D8', stroke = '#FFFDF6') {
  let wedges = '';
  for (let i = 0; i < den; i += 1) {
    const start = (i * 360) / den - 90;
    const end = ((i + 1) * 360) / den - 90;
    const a1 = (start * Math.PI) / 180;
    const a2 = (end * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const large = end - start > 180 ? 1 : 0;
    const d = `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2}Z`;
    wedges += `<path d="${d}" fill="${i < num ? color : empty}" stroke="${stroke}" stroke-width="4"/>`;
  }
  return `<g>${wedges}<circle cx="${cx}" cy="${cy}" r="${r * 0.12}" fill="${stroke}"/></g>`;
}

export function fractionBar(x, y, w, h, den, num, color = '#3E9BD6', empty = '#FFF3D8') {
  const gap = 5;
  const seg = (w - gap * (den - 1)) / den;
  let out = '';
  for (let i = 0; i < den; i += 1) {
    out += `<rect x="${x + i * (seg + gap)}" y="${y}" width="${seg}" height="${h}" rx="${Math.min(8, h / 3)}" fill="${i < num ? color : empty}"/>`;
  }
  return out;
}

export function coin(x, y, r = 26, label = '★', color = '#F8CE6B', rim = '#D9A53C', text = '#8A5A1E') {
  return `<g transform="translate(${x},${y})">
    <ellipse cx="0" cy="${r * 0.14}" rx="${r}" ry="${r * 0.9}" fill="${rim}" opacity=".5"/>
    <circle cx="0" cy="0" r="${r}" fill="${color}"/>
    <circle cx="0" cy="0" r="${r * 0.72}" fill="none" stroke="#FFF4C8" stroke-width="${r * 0.1}" opacity=".7"/>
    <text x="0" y="${r * 0.24}" text-anchor="middle" font-family="${FONT}" font-size="${r * 0.85}" font-weight="900" fill="${text}">${label}</text>
  </g>`;
}

export function coinStack(x, y, count = 4, r = 22, label = '★') {
  let out = '';
  for (let i = 0; i < count; i += 1) out += coin(x, y - i * r * 0.42, r, label);
  return out;
}

export function balance(x, y, s = 1, tilt = 6, p) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="4" rx="82" ry="16" fill="${p?.earth2 ?? '#C68B67'}" opacity=".35"/>
    <rect x="-9" y="-140" width="18" height="140" rx="9" fill="#8A6646"/>
    <rect x="-46" y="-8" width="92" height="16" rx="8" fill="#6E4F36"/>
    <g transform="rotate(${tilt})">
      <rect x="-136" y="-152" width="272" height="14" rx="7" fill="#9A7450"/>
      <circle cx="0" cy="-145" r="12" fill="#F8CE6B"/>
      <circle cx="-132" cy="-144" r="9" fill="#6E4F36"/>
      <circle cx="132" cy="-144" r="9" fill="#6E4F36"/>
    </g>
    <path d="M-132 -140 L-160 -72 M-132 -140 L-104 -72" stroke="#6E4F36" stroke-width="3.5"/>
    <path d="M132 -140 L104 -72 M132 -140 L160 -72" stroke="#6E4F36" stroke-width="3.5"/>
    <ellipse cx="-132" cy="-64" rx="42" ry="12" fill="#B98A5E"/>
    <ellipse cx="132" cy="-64" rx="42" ry="12" fill="#B98A5E"/>
    ${coinStack(-132, -82, 3, 16)}
    <path d="M132 -78 l7 -16 l7 16 l16 7 l-16 7 l-7 16 l-7 -16 l-16 -7Z" fill="#F8CE6B"/>
  </g>`;
}

export function clock(x, y, r = 52, p) {
  return `<g transform="translate(${x},${y})" filter="url(#soft)">
    <circle cx="0" cy="0" r="${r + 8}" fill="#F2B04A"/>
    <circle cx="0" cy="0" r="${r}" fill="#FFFDF6"/>
    ${[0, 1, 2, 3].map((i) => `<circle cx="0" cy="${-r * 0.78}" r="3.4" fill="#22314B" transform="rotate(${i * 90})"/>`).join('')}
    ${[30, 60, 120, 150, 210, 240, 300, 330].map((a) => `<circle cx="${Math.cos((a * Math.PI) / 180) * r * 0.78}" cy="${Math.sin((a * Math.PI) / 180) * r * 0.78}" r="2.2" fill="#8A99AD"/>`).join('')}
    <path d="M0 0 L0 ${-r * 0.52}" stroke="#22314B" stroke-width="6" stroke-linecap="round"/>
    <path d="M0 0 L${r * 0.4} 0" stroke="#F2853C" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="6" fill="#22314B"/>
  </g>`;
}

export function calendar(x, y, s = 1, color = '#FFFDF6') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <rect x="-62" y="-64" width="124" height="128" rx="16" fill="${color}"/>
    <rect x="-62" y="-64" width="124" height="32" rx="16" fill="#E2643B"/>
    <rect x="-62" y="-46" width="124" height="14" fill="#E2643B"/>
    <rect x="-40" y="-76" width="10" height="24" rx="5" fill="#22314B"/>
    <rect x="30" y="-76" width="10" height="24" rx="5" fill="#22314B"/>
    ${[0, 1, 2, 3].map((row) => [0, 1, 2, 3].map((col) => `<rect x="${-48 + col * 26}" y="${-16 + row * 24}" width="16" height="14" rx="4" fill="${row === 1 && col === 2 ? '#F2853C' : '#DDE7F0'}"/>`).join('')).join('')}
    <circle cx="24" cy="-16" r="20" fill="#F8CE6B" opacity=".9"/>
    <path d="M24 -28 l4 8 8 1 -6 6 1.5 8 -7.5 -4 -7.5 4 1.5 -8 -6 -6 8 -1Z" fill="#FFF8E8"/>
  </g>`;
}

export function book(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-110 -16 C-70 -34 -20 -30 0 -10 C20 -30 70 -34 110 -16 L110 52 C70 34 20 30 0 48 C-20 30 -70 34 -110 52Z" fill="#E2643B"/>
    <path d="M-100 -8 C-66 -22 -20 -18 0 0 L0 42 C-20 26 -66 28 -100 40Z" fill="#FFFDF6"/>
    <path d="M100 -8 C66 -22 20 -18 0 0 L0 42 C20 26 66 28 100 40Z" fill="#FFF8EA"/>
    <path d="M-82 -2 C-56 -10 -26 -8 -8 4" stroke="#DDE7F0" stroke-width="5" stroke-linecap="round"/>
    <path d="M-82 12 C-56 4 -26 6 -8 18" stroke="#DDE7F0" stroke-width="5" stroke-linecap="round"/>
    <path d="M82 -2 C56 -10 26 -8 8 4" stroke="#DDE7F0" stroke-width="5" stroke-linecap="round"/>
    <path d="M82 12 C56 4 26 6 8 18" stroke="#DDE7F0" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 -10 L0 44" stroke="#C95A4A" stroke-width="5"/>
  </g>`;
}

export function flask(x, y, s = 1, liquid = '#7ED0B4') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-14 -58 L-14 -22 C-52 -6 -50 58 0 58 C50 58 52 -6 14 -22 L14 -58Z" fill="#E9F7FF" opacity=".92"/>
    <path d="M-14 -58 L-14 -22 C-52 -6 -50 58 0 58 C50 58 52 -6 14 -22 L14 -58Z" fill="none" stroke="#B7D9E8" stroke-width="4"/>
    <path d="M-38 16 C-12 6 12 6 38 16 C44 40 24 54 0 54 C-24 54 -44 40 -38 16Z" fill="${liquid}" opacity=".9"/>
    <rect x="-18" y="-66" width="36" height="12" rx="6" fill="#B7D9E8"/>
    <circle cx="-12" cy="30" r="5" fill="#fff" opacity=".5"/>
    <circle cx="8" cy="20" r="4" fill="#fff" opacity=".55"/>
    <circle cx="14" cy="38" r="3" fill="#fff" opacity=".45"/>
    <circle cx="-8" cy="40" r="3" fill="#F8CE6B"/>
    <circle cx="0" cy="30" r="3" fill="#F8CE6B"/>
    <circle cx="-2" cy="-2" r="18" fill="#FFFDF6" opacity=".65"/>
    <circle cx="-7" cy="-5" r="2.6" fill="#22314B"/><circle cx="7" cy="-5" r="2.6" fill="#22314B"/>
    <path d="M-5 3 Q0 8 5 3" fill="none" stroke="#8A6646" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}

export function gear(x, y, r = 30, teeth = 8, color = '#8B78D8') {
  let pts = '';
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth;
    const rad = i % 2 === 0 ? r : r * 0.78;
    pts += `${x + Math.cos(angle) * rad},${y + Math.sin(angle) * rad} `;
  }
  return `<g><polygon points="${pts}" fill="${color}"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="#FFF8EA"/><circle cx="${x}" cy="${y}" r="${r * 0.16}" fill="${color}"/></g>`;
}

export function dice(x, y, s = 1, value = 5, rot = -8, color = '#FFFDF6') {
  const pips = {
    1: [[0, 0]],
    2: [[-1, -1], [1, 1]],
    3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
  };
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <rect x="-42" y="-42" width="84" height="84" rx="16" fill="${color}"/>
    <rect x="-42" y="-42" width="84" height="84" rx="16" fill="none" stroke="#D9B98C" stroke-width="3"/>
    ${(pips[value] ?? pips[5]).map(([dx, dy]) => `<circle cx="${dx * 22}" cy="${dy * 22}" r="7" fill="${dx === 0 && dy === 0 && value === 5 ? '#E2643B' : '#22314B'}"/>`).join('')}
  </g>`;
}

export function cube(x, y, s = 1, colors = ['#F6C963', '#F2853C', '#3E9BD6']) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M0 0 L0 -62 L54 -88 L54 -26Z" fill="${colors[0]}"/>
    <path d="M0 0 L0 -62 L-54 -88 L-54 -26Z" fill="${colors[1]}"/>
    <path d="M-54 -26 L0 0 L54 -26 L0 -52Z" fill="${colors[2]}"/>
    <path d="M0 -52 L0 0" stroke="#FFFDF6" stroke-width="2" opacity=".4"/>
  </g>`;
}

export function puzzle(x, y, s = 1, color = '#8B78D8', rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <path d="M-36 -36 L-10 -36 C-10 -50 10 -50 10 -36 L36 -36 L36 -10 C22 -10 22 10 36 10 L36 36 L10 36 C10 22 -10 22 -10 36 L-36 36 L-36 10 C-50 10 -50 -10 -36 -10Z" fill="${color}"/>
    <path d="M-36 -36 L-10 -36" stroke="#fff" stroke-width="3" opacity=".3"/>
  </g>`;
}

export function speechBubble(x, y, w = 150, h = 100, color = '#FFFDF6', symbol = 'check') {
  let mark = '';
  if (symbol === 'check') {
    mark = `<path d="M-26 4 L-6 24 L30 -18" stroke="#3FA983" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (symbol === 'cross') {
    mark = `<path d="M-22 -20 L22 22 M22 -20 L-22 22" stroke="#E2643B" stroke-width="13" stroke-linecap="round"/>`;
  } else {
    mark = `<text x="0" y="16" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="900" fill="#8B78D8">?</text>`;
  }
  return `<g transform="translate(${x},${y})" filter="url(#soft)">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${color}"/>
    <path d="M-16 ${h / 2 - 2} L0 ${h / 2 + 22} L18 ${h / 2 - 2}Z" fill="${color}"/>
    <g transform="translate(0,-2)" opacity=".9">${mark}</g>
  </g>`;
}

export function footprints(x, y, s = 1, color = '#C68B67', rot = -20) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity=".65">
    <ellipse cx="0" cy="0" rx="12" ry="18" fill="${color}"/>
    <circle cx="-3" cy="-22" r="4" fill="${color}"/>
    <circle cx="5" cy="-23" r="4" fill="${color}"/>
    <circle cx="11" cy="-20" r="3.4" fill="${color}"/>
    <circle cx="-9" cy="-20" r="3.4" fill="${color}"/>
  </g>`;
}

export function arrowCurve(x, y, s = 1, rot = 0, color = '#E2643B') {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <path d="M-60 24 C-10 -28 30 40 66 -4" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <path d="M46 -20 L72 -6 L50 14" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

export function maze(x, y, s = 1, color = '#22314B') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-70" y="-50" width="140" height="100" rx="12" fill="#FFF8E8"/>
    <path d="M-70 -30 H-30 V10 H10 V-50 M-70 10 H-50 V-10 H-10 V30 H30 V-10 H70 M-30 30 H10 M30 30 H70"
      fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-52" cy="38" r="7" fill="#E2643B"/>
    <circle cx="52" cy="38" r="7" fill="#3FA983"/>
  </g>`;
}

export function bulb(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <circle cx="0" cy="-26" r="46" fill="#FFE9A8"/>
    <circle cx="0" cy="-26" r="34" fill="#FFF6CF"/>
    <path d="M-16 16 L-16 28 C-16 38 16 38 16 28 L16 16Z" fill="#B9C6D6"/>
    <path d="M-16 30 H16 M-14 38 H14" stroke="#8A99AD" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 16 L0 -8 M0 -8 L-12 4 M0 -8 L12 4" stroke="#E8AE3C" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M52 -54 L64 -64 M48 -22 L64 -22 M40 -84 L46 -96 M-52 -54 L-64 -64 M-48 -22 L-64 -22"
      stroke="#F2B04A" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

export function butterfly(x, y, s = 1, color = '#B8A5E8') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="-28" cy="-22" rx="34" ry="26" fill="${color}" transform="rotate(-24 -28 -22)"/>
    <ellipse cx="28" cy="-22" rx="34" ry="26" fill="${color}" transform="rotate(24 28 -22)"/>
    <ellipse cx="-22" cy="20" rx="24" ry="20" fill="${color}" opacity=".85" transform="rotate(18 -22 20)"/>
    <ellipse cx="22" cy="20" rx="24" ry="20" fill="${color}" opacity=".85" transform="rotate(-18 22 20)"/>
    <circle cx="-36" cy="-26" r="9" fill="#FFF8E8" opacity=".55"/>
    <circle cx="36" cy="-26" r="9" fill="#FFF8E8" opacity=".55"/>
    <ellipse cx="0" cy="4" rx="9" ry="34" fill="#22314B"/>
    <path d="M-4 -30 C-16 -46 -22 -48 -28 -50 M4 -30 C16 -46 22 -48 28 -50" stroke="#22314B" stroke-width="3" stroke-linecap="round" fill="none"/>
    <circle cx="-28" cy="-50" r="4" fill="#22314B"/><circle cx="28" cy="-50" r="4" fill="#22314B"/>
  </g>`;
}

export function spiral(cx, cy, turns = 2.6, step = 12, color = '#F2B04A', width = 10) {
  let d = '';
  const total = Math.floor(turns * 40);
  for (let i = 0; i <= total; i += 1) {
    const angle = (i / 40) * Math.PI * 2;
    const r = 4 + (i / total) * turns * step * 4;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)} ${py.toFixed(1)} `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity=".9"/>`;
}

export function rabbit(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="0" rx="34" ry="28" fill="#FFFDF6"/>
    <circle cx="0" cy="-30" r="24" fill="#FFFDF6"/>
    <ellipse cx="-13" cy="-58" rx="9" ry="26" fill="#FFFDF6" transform="rotate(-12 -13 -58)"/>
    <ellipse cx="20" cy="-58" rx="9" ry="26" fill="#FFFDF6" transform="rotate(16 20 -58)"/>
    <ellipse cx="-13" cy="-58" rx="4" ry="17" fill="#F3B7C0" transform="rotate(-12 -13 -58)"/>
    <ellipse cx="20" cy="-58" rx="4" ry="17" fill="#F3B7C0" transform="rotate(16 20 -58)"/>
    <circle cx="-9" cy="-32" r="3" fill="#22314B"/><circle cx="9" cy="-32" r="3" fill="#22314B"/>
    <path d="M-4 -24 Q0 -20 4 -24" stroke="#C97B8B" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="-18" cy="-22" r="4" fill="#F3B7C0" opacity=".7"/><circle cx="18" cy="-22" r="4" fill="#F3B7C0" opacity=".7"/>
    <circle cx="30" cy="12" r="10" fill="#FFFDF6"/>
    <path d="M-32 18 C-42 8 -44 2 -38 -2" stroke="#E8DCCB" stroke-width="2" fill="none"/>
  </g>`;
}

export function snail(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-52 16 C-70 10 -74 -2 -64 -8 C-50 -16 -42 -2 -52 4" fill="#E8C39A" stroke="#C68B67" stroke-width="3"/>
    <ellipse cx="-6" cy="14" rx="48" ry="20" fill="#F6D98A"/>
    <circle cx="6" cy="-6" r="34" fill="#F2B04A"/>
    <circle cx="6" cy="-6" r="24" fill="none" stroke="#E2962F" stroke-width="6"/>
    <circle cx="6" cy="-6" r="12" fill="none" stroke="#E2962F" stroke-width="6"/>
    <circle cx="6" cy="-6" r="4" fill="#E2962F"/>
    <path d="M-10 2 C-2 -12 16 -8 16 4" stroke="#E2962F" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M40 6 L48 -26 M44 8 L58 -18" stroke="#F6D98A" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="-28" r="5" fill="#22314B"/><circle cx="60" cy="-20" r="5" fill="#22314B"/>
    <path d="M48 -20 Q54 -14 60 -18" stroke="#C97B8B" stroke-width="2.4" fill="none"/>
  </g>`;
}

export function sunflower(x, y, s = 1) {
  let petals = '';
  for (let i = 0; i < 12; i += 1) {
    petals += `<ellipse cx="0" cy="-34" rx="10" ry="22" fill="#F8CE6B" transform="rotate(${i * 30})"/>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0 0 C-4 40 4 60 0 74" stroke="#3FA983" stroke-width="8" stroke-linecap="round" fill="none"/>
    <ellipse cx="-20" cy="42" rx="18" ry="9" fill="#6BC58D" transform="rotate(-24 -20 42)"/>
    <ellipse cx="20" cy="58" rx="18" ry="9" fill="#6BC58D" transform="rotate(22 20 58)"/>
    <g transform="translate(0,-50)">${petals}<circle cx="0" cy="0" r="24" fill="#8A5A2E"/><circle cx="0" cy="0" r="17" fill="#B87A3E"/><circle cx="-6" cy="-6" r="3" fill="#5E3A1C"/><circle cx="7" cy="-2" r="3" fill="#5E3A1C"/><circle cx="-2" cy="8" r="3" fill="#5E3A1C"/></g>
  </g>`;
}

export function trophy(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-46 -76 L46 -76 L40 -28 C34 -4 16 6 0 6 C-16 6 -34 -4 -40 -28Z" fill="#F8CE6B"/>
    <path d="M-46 -68 C-78 -66 -80 -30 -48 -24" fill="none" stroke="#E8AE3C" stroke-width="10" stroke-linecap="round"/>
    <path d="M46 -68 C78 -66 80 -30 48 -24" fill="none" stroke="#E8AE3C" stroke-width="10" stroke-linecap="round"/>
    <rect x="-12" y="4" width="24" height="26" rx="8" fill="#E8AE3C"/>
    <rect x="-38" y="26" width="76" height="18" rx="9" fill="#C98A22"/>
    <path d="M0 -58 l7 14 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2Z" fill="#FFF8E8"/>
  </g>`;
}

export function lock(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-34 -18 L-34 -42 C-34 -68 34 -68 34 -42 L34 -18" fill="none" stroke="#8A99AD" stroke-width="13" stroke-linecap="round"/>
    <rect x="-50" y="-24" width="100" height="86" rx="18" fill="#3E9BD6"/>
    <rect x="-50" y="-24" width="100" height="26" rx="13" fill="#fff" opacity=".16"/>
    <circle cx="0" cy="6" r="12" fill="#FFF8E8"/>
    <rect x="-4" y="10" width="8" height="24" rx="4" fill="#FFF8E8"/>
  </g>`;
}

export function key(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <circle cx="-30" cy="0" r="22" fill="#F2B04A"/>
    <circle cx="-30" cy="0" r="9" fill="#FFF3D8"/>
    <rect x="-12" y="-7" width="70" height="14" rx="7" fill="#F2B04A"/>
    <rect x="38" y="4" width="12" height="18" rx="5" fill="#F2B04A"/>
    <rect x="18" y="4" width="12" height="14" rx="5" fill="#F2B04A"/>
  </g>`;
}

export function basket(x, y, s = 1, p) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M-62 -28 L62 -28 L48 54 C46 62 38 66 30 66 L-30 66 C-38 66 -46 62 -48 54Z" fill="#E8B06A"/>
    <path d="M-62 -28 L62 -28 L58 0 L-58 0Z" fill="#C98A4E"/>
    ${[-36, -12, 12, 36].map((dx) => `<path d="M${dx} 6 L${dx * 0.8} 60" stroke="#C98A4E" stroke-width="5" opacity=".6"/>`).join('')}
    <path d="M-48 -28 C-48 -78 48 -78 48 -28" fill="none" stroke="#B87A3E" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-24" cy="-38" r="21" fill="#F2853C"/>
    <circle cx="4" cy="-44" r="20" fill="#F8CE6B"/>
    <circle cx="30" cy="-36" r="18" fill="#6BC58D"/>
    <circle cx="-30" cy="-46" r="5" fill="#fff" opacity=".35"/>
    <path d="M-4 -58 C-2 -72 10 -74 14 -62" fill="none" stroke="#3FA983" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

export function pot(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="46" rx="78" ry="14" fill="#22314B" opacity=".1"/>
    <path d="M-74 -14 L74 -14 L64 44 C62 54 50 58 38 58 L-38 58 C-50 58 -62 54 -64 44Z" fill="#3E9BD6"/>
    <rect x="-84" y="-26" width="168" height="20" rx="10" fill="#2F7FB8"/>
    <path d="M-56 -46 C-50 -70 -30 -70 -24 -46 M0 -46 C6 -70 26 -70 32 -46" stroke="#B7D9E8" stroke-width="8" stroke-linecap="round" fill="none" opacity=".75"/>
    <rect x="-22" y="4" width="44" height="14" rx="7" fill="#FFF8E8" opacity=".25"/>
    <circle cx="-84" cy="22" r="14" fill="none" stroke="#2F7FB8" stroke-width="9"/>
    <circle cx="84" cy="22" r="14" fill="none" stroke="#2F7FB8" stroke-width="9"/>
    <path d="M-40 20 Q0 34 40 20" stroke="#FFF8E8" stroke-width="3" fill="none" opacity=".4"/>
  </g>`;
}

export function piggy(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="32" rx="66" ry="14" fill="#22314B" opacity=".1"/>
    <ellipse cx="0" cy="0" rx="72" ry="54" fill="#F3A6A0"/>
    <ellipse cx="-44" cy="-6" rx="30" ry="26" fill="#F3A6A0"/>
    <path d="M-58 -26 L-70 -52 L-42 -40Z" fill="#E58781"/>
    <path d="M-26 -26 L-18 -54 L-4 -32Z" fill="#E58781"/>
    <circle cx="-74" cy="2" r="17" fill="#E58781"/>
    <ellipse cx="-74" cy="2" rx="10" ry="7" fill="#C96A64"/>
    <circle cx="-35" cy="-16" r="4" fill="#22314B"/>
    <circle cx="-20" cy="18" r="4" fill="#C96A64"/>
    <path d="M-4 -52 L16 -52" stroke="#C96A64" stroke-width="5" stroke-linecap="round"/>
    <rect x="-68" y="-2" width="12" height="34" rx="6" fill="#E58781"/>
    <rect x="46" y="-2" width="12" height="34" rx="6" fill="#E58781"/>
    <circle cx="30" cy="-58" r="14" fill="#F8CE6B"/>
    <rect x="27" y="-64" width="6" height="12" rx="3" fill="#8A5A1E"/>
  </g>`;
}

export function sunflowerSpiral(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">${spiral(0, 0, 2.8, 9, '#E8AE3C', 6)}${star(0, 0, 10, '#F2853C')}</g>`;
}

export function ruler(x, y, s = 1, rot = 0, color = '#F2B04A') {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <rect x="-90" y="-20" width="180" height="40" rx="12" fill="${color}"/>
    <rect x="-90" y="-20" width="180" height="11" rx="5.5" fill="#fff" opacity=".22"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${-72 + i * 18} -10 L${-72 + i * 18} ${i % 2 === 0 ? 4 : -2}" stroke="#8A5A1E" stroke-width="3" stroke-linecap="round"/>`).join('')}
  </g>`;
}

export function protractor(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <path d="M-80 20 A80 80 0 0 1 80 20Z" fill="#9AD9C5" opacity=".9"/>
    <path d="M-80 20 A80 80 0 0 1 80 20" fill="none" stroke="#3FA983" stroke-width="7"/>
    <rect x="-86" y="20" width="172" height="12" rx="6" fill="#3FA983"/>
    <path d="M-40 20 L0 -20 L40 20" stroke="#FFFDF6" stroke-width="3" fill="none" opacity=".7"/>
    ${[-60, -30, 0, 30, 60].map((dx) => `<path d="M${dx} 12 L${dx} 2" stroke="#2F8A6B" stroke-width="2.5" opacity=".6"/>`).join('')}
  </g>`;
}

export function matchstick(x1, y1, x2, y2, color = '#E8C39A', head = '#E2643B') {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return `<g><line x1="${x1}" y1="${y1}" x2="${x2 - ux * 7}" y2="${y2 - uy * 7}" stroke="${color}" stroke-width="6" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="6" fill="${head}"/></g>`;
}

const SEGMENTS = {
  0: ['a', 'b', 'c', 'd', 'e', 'f'],
  1: ['b', 'c'],
  2: ['a', 'b', 'g', 'e', 'd'],
  3: ['a', 'b', 'g', 'c', 'd'],
  4: ['f', 'g', 'b', 'c'],
  5: ['a', 'f', 'g', 'c', 'd'],
  6: ['a', 'f', 'g', 'e', 'c', 'd'],
  7: ['a', 'b', 'c'],
  8: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  9: ['a', 'b', 'c', 'd', 'f', 'g'],
};

export function matchDigit(x, y, digit, w = 54, h = 100) {
  const hw = w;
  const hh = h;
  const segs = {
    a: [[0, 0], [hw, 0]],
    b: [[hw, 0], [hw, hh / 2]],
    c: [[hw, hh / 2], [hw, hh]],
    d: [[0, hh], [hw, hh]],
    e: [[0, hh / 2], [0, hh]],
    f: [[0, 0], [0, hh / 2]],
    g: [[0, hh / 2], [hw, hh / 2]],
  };
  return `<g transform="translate(${x},${y})">${SEGMENTS[digit]
    .map((key) => matchstick(segs[key][0][0], segs[key][0][1], segs[key][1][0], segs[key][1][1]))
    .join('')}</g>`;
}

export function matchEquation(x, y, p) {
  return `<g transform="translate(${x},${y})">
    ${matchDigit(0, 0, 6, 42, 80)}
    <g transform="translate(60,40)">${matchstick(0, 0, 34, 0)}${matchstick(17, -17, 17, 17)}</g>
    ${matchDigit(112, 0, 4, 42, 80)}
    <g transform="translate(174,20)">${matchstick(0, 0, 30, 0)}${matchstick(0, 18, 30, 18)}</g>
    ${matchDigit(220, 0, 4, 42, 80)}
  </g>`;
}

export function lightRays(x, y, r = 100, color = '#F2B04A') {
  let out = '';
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4;
    out += `<line x1="${x + Math.cos(angle) * r}" y1="${y + Math.sin(angle) * r}" x2="${x + Math.cos(angle) * (r + 22)}" y2="${y + Math.sin(angle) * (r + 22)}" stroke="${color}" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
  }
  return out;
}

export function balloon(x, y, s = 1, color = '#F2853C') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="26" ry="32" fill="${color}"/>
    <path d="M0 32 C-6 50 6 58 0 72" stroke="#8A99AD" stroke-width="2.5" fill="none"/>
    <ellipse cx="-7" cy="-10" rx="6" ry="9" fill="#fff" opacity=".35"/>
  </g>`;
}

export function flag(x, y, s = 1, color = '#E2643B') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0 0 L0 -96" stroke="#8A6646" stroke-width="6" stroke-linecap="round"/>
    <path d="M2 -94 C30 -104 44 -82 72 -92 L72 -56 C44 -46 30 -68 2 -58Z" fill="${color}"/>
    <circle cx="0" cy="-98" r="6" fill="#F8CE6B"/>
  </g>`;
}

export function abacus(x, y, s = 1) {
  let beads = '';
  const rows = [3, 5, 2, 6];
  rows.forEach((count, row) => {
    const yy = -36 + row * 22;
    for (let i = 0; i < 8; i += 1) {
      beads += `<circle cx="${-56 + i * 16}" cy="${yy}" r="6.5" fill="${i < count ? '#F2853C' : '#DDE7F0'}"/>`;
    }
  });
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <rect x="-74" y="-58" width="148" height="112" rx="14" fill="#E8B06A"/>
    <rect x="-62" y="-48" width="124" height="92" rx="8" fill="#FFF3D8"/>
    ${beads}
  </g>`;
}

export function pyramid(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M0 0 L-74 44 L74 44Z" fill="#F2B04A"/>
    <path d="M0 0 L74 44 L22 44Z" fill="#E8AE3C"/>
    <path d="M-52 32 L0 32 M-26 18 L26 18" stroke="#FFF8E8" stroke-width="3" opacity=".5"/>
  </g>`;
}

export function heart(x, y, s = 1, color = '#F2853C') {
  return `<path d="M${x} ${y + 10} C${x - 24} ${y - 8} ${x - 20} ${y - 30} ${x} ${y - 18} C${x + 20} ${y - 30} ${x + 24} ${y - 8} ${x} ${y + 10}Z" fill="${color}" transform="scale(${s})" transform-origin="${x} ${y}"/>`;
}

export function cat(x, y, s = 1, color = '#F2B04A') {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <path d="M32 6 C62 -2 66 -34 48 -44" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="50" ry="36" fill="${color}"/>
    <circle cx="0" cy="-36" r="32" fill="${color}"/>
    <path d="M-30 -58 L-38 -92 L-6 -72Z" fill="${color}"/>
    <path d="M30 -58 L38 -92 L6 -72Z" fill="${color}"/>
    <path d="M-27 -62 L-32 -82 L-13 -70Z" fill="#F3B7C0"/>
    <path d="M27 -62 L32 -82 L13 -70Z" fill="#F3B7C0"/>
    <circle cx="-12" cy="-38" r="3.4" fill="#22314B"/><circle cx="12" cy="-38" r="3.4" fill="#22314B"/>
    <path d="M-3 -29 L0 -25 L3 -29Z" fill="#C96A64"/>
    <path d="M-18 -26 L-38 -30 M-18 -21 L-38 -18 M18 -26 L38 -30 M18 -21 L38 -18" stroke="#C98A4E" stroke-width="2" stroke-linecap="round"/>
    <circle cx="-19" cy="-26" r="4" fill="#F3B7C0" opacity=".7"/><circle cx="19" cy="-26" r="4" fill="#F3B7C0" opacity=".7"/>
    <path d="M-8 8 Q0 14 8 8" stroke="#C98A4E" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="-40" y="26" width="16" height="22" rx="8" fill="${color}"/>
    <rect x="24" y="26" width="16" height="22" rx="8" fill="${color}"/>
  </g>`;
}

export function robot(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#soft)">
    <ellipse cx="0" cy="4" rx="38" ry="9" fill="#22314B" opacity=".12"/>
    <path d="M0 -92 L0 -112" stroke="#8A99AD" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-118" r="9" fill="#F2853C"/>
    <rect x="-46" y="-90" width="92" height="74" rx="24" fill="#B9DAEA"/>
    <rect x="-34" y="-78" width="68" height="40" rx="16" fill="#22314B"/>
    <circle cx="-14" cy="-58" r="7" fill="#7ED0B4"/><circle cx="14" cy="-58" r="7" fill="#7ED0B4"/>
    <path d="M-10 -46 Q0 -38 10 -46" stroke="#7ED0B4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="-38" y="-16" width="76" height="54" rx="18" fill="#3E9BD6"/>
    <rect x="-29" y="-4" width="58" height="30" rx="12" fill="#FFF8E8" opacity=".3"/>
    <circle cx="0" cy="12" r="9" fill="#F8CE6B"/>
    <rect x="-58" y="-12" width="16" height="38" rx="8" fill="#B9DAEA"/>
    <rect x="42" y="-12" width="16" height="38" rx="8" fill="#B9DAEA"/>
    <rect x="-28" y="38" width="18" height="18" rx="8" fill="#8A99AD"/>
    <rect x="10" y="38" width="18" height="18" rx="8" fill="#8A99AD"/>
  </g>`;
}

export function label(x, y, w, h, color = '#FFFDF6') {
  return `<g transform="translate(${x},${y})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${color}"/>
    <circle cx="${-w / 2 + 16}" cy="0" r="4" fill="#F2853C"/>
    <rect x="${-w / 2 + 28}" y="-3" width="${w * 0.42}" height="6" rx="3" fill="#DDE7F0"/>
    <rect x="${-w / 2 + 28 + w * 0.42 + 8}" y="-3" width="${w * 0.16}" height="6" rx="3" fill="#DDE7F0"/>
  </g>`;
}