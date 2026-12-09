/**
 * Shared HTML building blocks: document shell, navigation, footer and icons.
 * Everything is plain strings so the generator has no runtime dependencies.
 */
import { site, home } from '../../src/data/site.js';

export const BASE = '/mathwonder/';
export const url = (path = '') => `${BASE}${String(path).replace(/^\/+/, '')}`;
export const abs = (path = '') => `${site.url}${String(path).replace(/^\/+/, '')}`;

export const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const icons = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
  arrowDown: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v13M6 12l6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5C6.8 4 9.4 4.4 12 6v14c-2.6-1.6-5.2-2-8-.5zM20 5.5C17.2 4 14.6 4.4 12 6v14c2.6-1.6 5.2-2 8-.5z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1Z"/></svg>',
  bookmarkFill: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="icon-fill"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5c.7 4.6 1.9 5.8 6.5 6.5-4.6.7-5.8 1.9-6.5 6.5-.7-4.6-1.9-5.8-6.5-6.5 4.6-.7 5.8-1.9 6.5-6.5Z"/><path d="M18.5 16.5c.3 1.9.8 2.4 2.7 2.7-1.9.3-2.4.8-2.7 2.7-.3-1.9-.8-2.4-2.7-2.7 1.9-.3 2.4-.8 2.7-2.7Z"/></svg>',
  hint: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 18h6M10 21h4M8.3 14.5a6 6 0 1 1 7.4 0c-.6.5-.9 1.1-.7 2H9c.2-.9-.1-1.5-.7-2Z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 11a8 8 0 1 0-2.4 6.2M20 5v6h-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5 19 12 8 18.5Z"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.9 7.6-3.7M8.2 13.1l7.6 3.7"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3 5 6v6c0 4.2 2.9 7.4 7 9 4.1-1.6 7-4.8 7-9V6Z"/><path d="m9 12 2 2 4-4"/></svg>',
  compass: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10.5 12 4l8 6.5V20h-5v-5H9v5H4Z"/></svg>',
};

export function logoMark(size = 42) {
  return `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="46" height="46" rx="14" fill="#22314B"/>
    <circle cx="34.5" cy="13" r="4.6" fill="#F8CE6B"/>
    <circle cx="34.5" cy="13" r="8" fill="#F8CE6B" opacity=".18"/>
    <ellipse cx="23" cy="34" rx="15" ry="5.2" fill="#6BC58D"/>
    <path d="M8 33.2c1 5.6 7.6 9.6 15 9.6s14-4 15-9.6c-4.6 2.4-9.6 3.6-15 3.6s-10.4-1.2-15-3.6Z" fill="#C68B67"/>
    <path d="M18.5 31.5v-8.2l4.7-3.4 4.7 3.4v8.2Z" fill="#FFF6E4"/>
    <path d="m17 22.6 6.2-4.6 6.2 4.6" fill="none" stroke="#F2853C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M23.2 22.6v-4.3" stroke="#8A6646" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M23.6 18.4c1.4-.7 2.5.1 3.8-.4v2c-1.3.5-2.4-.3-3.8.4Z" fill="#F8CE6B"/>
    <circle cx="11.5" cy="29.5" r="1.5" fill="#F8CE6B"/>
    <circle cx="37" cy="31" r="1.2" fill="#B8A5E8"/>
  </svg>`;
}

function brand() {
  return `<a class="brand" href="${url()}" aria-label="MathWonder 数学奇想岛，返回首页">
    ${logoMark(42)}
    <span class="brand__text">
      <span class="brand__en">MathWonder</span>
      <span class="brand__zh">数学奇想岛</span>
    </span>
  </a>`;
}

function navLinks(active) {
  return site.nav
    .map((item) => {
      const isActive =
        active === item.topic || (item.page && active === item.page) ? ' is-active' : '';
      const current = isActive ? ' aria-current="page"' : '';
      return `<a class="nav__link${isActive}" href="${url(item.href)}"${current}>${esc(item.label)}</a>`;
    })
    .join('');
}

function header(active) {
  return `<header class="site-header" data-header>
    <div class="container header__inner">
      ${brand()}
      <nav class="nav" aria-label="主要导航">${navLinks(active)}</nav>
      <div class="header__actions">
        <button class="iconbtn search-open" type="button" data-search-open aria-label="搜索全站文章" aria-haspopup="dialog">
          ${icons.search}<span class="search-open__label">搜索</span>
        </button>
        <a class="btn btn--small btn--ink header__explore" href="${url('explore/')}">探索全部</a>
        <button class="hamburger" type="button" aria-label="打开菜单" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
          <span class="hamburger__line"></span><span class="hamburger__line"></span><span class="hamburger__line"></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
      <nav class="mobile-menu__nav" aria-label="移动端导航">
        ${site.nav
          .map(
            (item) =>
              `<a class="mobile-menu__link" href="${url(item.href)}"${active === item.topic || (item.page && active === item.page) ? ' aria-current="page"' : ''}>${esc(item.label)}${icons.arrow}</a>`,
          )
          .join('')}
        <a class="mobile-menu__link mobile-menu__link--soft" href="${url('explore/')}">探索全部文章${icons.arrow}</a>
        <a class="mobile-menu__link mobile-menu__link--soft" href="${url('about/')}">关于数学奇想岛${icons.arrow}</a>
      </nav>
      <div class="mobile-menu__foot">
        <button class="btn btn--ghost btn--block" type="button" data-search-open>${icons.search} 搜索文章、标签</button>
        <p>${esc(site.tagline)}</p>
      </div>
    </div>
  </header>`;
}

function searchDialog() {
  return `<dialog class="search-dialog" id="search-dialog" aria-labelledby="search-title">
    <div class="search-dialog__panel">
      <div class="search-dialog__head">
        <div>
          <p class="search-dialog__eyebrow">Search the island</p>
          <h2 id="search-title">搜索整座小岛</h2>
        </div>
        <button class="iconbtn iconbtn--bordered" type="button" data-search-close aria-label="关闭搜索">${icons.close}</button>
      </div>
      <form class="search-form" role="search" data-search-form>
        <span class="search-form__icon">${icons.search}</span>
        <input id="site-search" name="q" type="search" placeholder="试试：分数、圆周率、火柴棒、超市…" autocomplete="off" aria-label="输入要搜索的内容" />
        <kbd class="search-form__kbd">/</kbd>
      </form>
      <div class="search-dialog__body">
        <div class="search-suggest" data-search-suggest>
          <p class="search-suggest__label">大家都在找</p>
          <div class="search-suggest__chips">
            <button type="button" data-search-term="分数">分数</button>
            <button type="button" data-search-term="规律">数字规律</button>
            <button type="button" data-search-term="圆周率">圆周率</button>
            <button type="button" data-search-term="概率">概率</button>
            <button type="button" data-search-term="火柴棒">火柴棒</button>
          </div>
        </div>
        <p class="search-status" data-search-status aria-live="polite"></p>
        <ul class="search-results" data-search-results></ul>
      </div>
    </div>
  </dialog>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="brand brand--footer" href="${url()}" aria-label="MathWonder 数学奇想岛，返回首页">
            ${logoMark(46)}
            <span class="brand__text">
              <span class="brand__en">MathWonder</span>
              <span class="brand__zh">数学奇想岛</span>
            </span>
          </a>
          <p class="footer__tagline">${esc(site.tagline)}</p>
          <p class="footer__desc">用故事、生活、实验和谜题，陪 1-6 年级的孩子真正理解数学。</p>
          <p class="footer__safe">${icons.shield}<span>无广告 · 无账号 · 不收集儿童个人信息</span></p>
        </div>
        <nav class="footer__col" aria-label="探索主题">
          <h3>探索主题</h3>
          <a href="${url('topics/detective/')}">数学侦探社</a>
          <a href="${url('topics/lab/')}">奇妙数学实验室</a>
          <a href="${url('topics/life/')}">生活中的数学</a>
          <a href="${url('topics/stories/')}">数学故事馆</a>
          <a href="${url('topics/thinking/')}">思维训练营</a>
          <a href="${url('topics/puzzle/')}">数学挑战岛</a>
        </nav>
        <nav class="footer__col" aria-label="互动与工具">
          <h3>动手玩</h3>
          <a href="${url('explore/')}">探索全部文章</a>
          <a href="${url('challenge/')}">每日挑战</a>
          <a href="${url('labs/')}">数学实验室</a>
          <a href="${url('games/')}">数学小游戏</a>
          <a href="${url('about/')}">关于小岛</a>
        </nav>
        <div class="footer__col footer__col--note">
          <h3>给家长的话</h3>
          <p>算得快不等于想得深。这里不排名、不刷题，只把每一个“为什么”讲清楚。</p>
          <a class="footer__more" href="${url('about/')}">我们的教育理念 ${icons.arrow}</a>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© 2026 MathWonder 数学奇想岛 · 内容仅供学习与教学使用</p>
        <p class="footer__made">为好奇心而建 <span aria-hidden="true">·</span> 简体中文</p>
      </div>
    </div>
  </footer>`;
}

export function layout({
  title,
  description,
  path = '',
  active = '',
  bodyClass = '',
  main,
  script = '',
  ogImage = 'assets/images/og-mathwonder.webp',
  ogType = 'website',
  jsonLd = null,
  preload = '',
}) {
  const fullTitle =
    path === '' ? `${site.name} 数学奇想岛 · ${site.tagline}` : `${title} | ${site.name} 数学奇想岛`;
  const canonical = abs(path);
  const jsonLdTag = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    : '';
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="keywords" content="${esc(site.keywords.join('，'))}" />
  <meta name="author" content="${esc(site.author)}" />
  <meta name="theme-color" content="#FFFBF2" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="${esc(site.name)} 数学奇想岛" />
  <meta property="og:locale" content="zh_CN" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${abs(ogImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${abs(ogImage)}" />
  <link rel="icon" type="image/svg+xml" href="${url('favicon.svg')}" />
  <link rel="apple-touch-icon" href="${url('apple-touch-icon.png')}" />
  <link rel="manifest" href="${url('site.webmanifest')}" />
  <link rel="stylesheet" href="/src/styles/main.css" />
  ${preload}
  ${jsonLdTag}
</head>
<body class="${bodyClass}" data-base="${BASE}">
  <a class="skip-link" href="#main">跳到主要内容</a>
  ${header(active)}
  ${searchDialog()}
  <main id="main" tabindex="-1">
${main}
  </main>
  ${footer()}
  <div class="toast" role="status" aria-live="polite" data-toast></div>
  <noscript><div class="noscript">互动实验和小游戏需要开启 JavaScript。文章内容可以直接阅读。</div></noscript>
  <script type="module" src="/src/client/shared.js"></script>
  ${script ? `<script type="module" src="/src/client/${script}.js"></script>` : ''}
</body>
</html>
`;
}

export function sectionHead({ eyebrow, title, description, action = '', align = '' }) {
  return `<div class="section-head ${align}">
    <div class="section-head__copy">
      <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>${esc(eyebrow)}</p>
      <h2>${title}</h2>
      ${description ? `<p class="section-head__desc">${esc(description)}</p>` : ''}
    </div>
    ${action ? `<div class="section-head__action">${action}</div>` : ''}
  </div>`;
}

export function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="面包屑导航">${items
    .map((item, index) => {
      const sep = index > 0 ? '<span aria-hidden="true">/</span>' : '';
      return item.href
        ? `${sep}<a href="${item.href}">${esc(item.label)}</a>`
        : `${sep}<span aria-current="page">${esc(item.label)}</span>`;
    })
    .join('')}</nav>`;
}

export function ctaBand() {
  return `<section class="section cta-band">
    <div class="container cta-band__inner">
      <div>
        <p class="eyebrow eyebrow--light"><span class="eyebrow__spark">${icons.spark}</span>准备好出发了吗</p>
        <h2>下一座小岛，等你来发现</h2>
        <p>26 篇原创深读、12 道每日挑战、4 个实验和 5 个小游戏，全部免费，不收集任何个人信息。</p>
      </div>
      <div class="cta-band__actions">
        <a class="btn btn--cream" href="${url('explore/')}">开始探索 ${icons.arrow}</a>
        <a class="btn btn--outline-light" href="${url('challenge/')}">今天的挑战</a>
      </div>
    </div>
  </section>`;
}

export const siteTagline = home.hero.title.join('');