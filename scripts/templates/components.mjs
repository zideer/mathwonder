/**
 * Reusable cards and small display components.
 */
import { icons, url, esc } from './common.mjs';
import { getTopic } from '../../src/data/topics.js';
import { gradeLabel, difficultyMeta, difficultyLabel, getTopicArticles, articlePath } from '../../src/data/articles/index.js';

export function image(name, alt, { sizes = '(max-width: 720px) 100vw, 480px', eager = false, className = '' } = {}) {
  const base = url(`assets/images/${name}`);
  return `<img${className ? ` class="${className}"` : ''} src="${base}.webp" srcset="${base}-sm.webp 480w, ${base}.webp 960w" sizes="${sizes}" width="960" height="720" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''} />`;
}

export function heroImage(eager = true) {
  const base = url('assets/images/hero-math-island');
  return `<img class="hero__img" src="${base}.webp" srcset="${base}-sm.webp 896w, ${base}.webp 1792w" sizes="(max-width: 980px) 94vw, 620px" width="1792" height="1024" alt="漂浮在云海上的数学奇想岛：奶油色城堡、数字方块和两位小探险家站在绿色草地上" ${eager ? 'fetchpriority="high"' : ''} decoding="async" />`;
}

export function difficultyDots(level) {
  const meta = difficultyMeta[level] ?? difficultyMeta[2];
  return `<span class="level level--${level}" title="难度：${meta.label}" aria-label="难度：${meta.label}">${[1, 2, 3]
    .map((n) => `<i class="${n <= level ? 'on' : ''}"></i>`)
    .join('')}<span class="level__text">${meta.short}</span></span>`;
}

export function favoriteButton(slug, title, { label = true, className = '' } = {}) {
  return `<button class="favbtn ${className}" type="button" data-fav="${slug}" aria-pressed="false" aria-label="收藏《${esc(title)}》">
    ${icons.bookmark}<span class="favbtn__text">${label ? '收藏' : ''}</span>
  </button>`;
}

export function articleMeta(article, { topic = true } = {}) {
  const topicData = getTopic(article.topic);
  return `<div class="meta">
    ${topic ? `<a class="meta__topic meta__topic--${topicData.accent}" href="${url(`topics/${topicData.slug}/`)}">${esc(topicData.name)}</a>` : ''}
    <span class="meta__item">${icons.clock}${article.minutes} 分钟</span>
    <span class="meta__item">${esc(gradeLabel(article.grades))}</span>
    ${difficultyDots(article.difficulty)}
  </div>`;
}

function searchText(article) {
  const topic = getTopic(article.topic);
  return [article.title, article.summary, article.eyebrow, topic.name, ...(article.tags ?? [])]
    .join(' ')
    .toLowerCase();
}

export function articleCard(article, { wide = false, eager = false } = {}) {
  const topic = getTopic(article.topic);
  const href = url(articlePath(article.slug));
  return `<article class="acard${wide ? ' acard--wide' : ''}" data-article-card data-slug="${article.slug}" data-topics="${article.topic}" data-grade-min="${article.grades[0]}" data-grade-max="${article.grades[1]}" data-level="${article.difficulty}" data-minutes="${article.minutes}" data-search="${esc(searchText(article))}">
    <a class="acard__media" href="${href}" tabindex="-1" aria-label="阅读《${esc(article.title)}》">
      ${image(article.image, article.imageAlt, { eager, sizes: wide ? '(max-width: 900px) 100vw, 560px' : '(max-width: 720px) 100vw, 380px' })}
      <span class="acard__badge">${esc(article.eyebrow)}</span>
    </a>
    ${favoriteButton(article.slug, article.title, { label: false, className: 'favbtn--card' })}
    <div class="acard__body">
      <div class="acard__top">
        <a class="acard__topic acard__topic--${topic.accent}" href="${url(`topics/${topic.slug}/`)}">${esc(topic.name)}</a>
        <span class="acard__grade">${esc(gradeLabel(article.grades))}</span>
      </div>
      <h3 class="acard__title"><a href="${href}">${esc(article.title)}</a></h3>
      <p class="acard__summary">${esc(article.summary)}</p>
      <div class="acard__meta">
        <span class="meta__item">${icons.clock}${article.minutes} 分钟</span>
        ${difficultyDots(article.difficulty)}
      </div>
    </div>
  </article>`;
}

export function topicCard(topic, { variant = 'default' } = {}) {
  const count = getTopicArticles(topic.slug).length;
  return `<a class="tcard tcard--${topic.accent} tcard--${topic.slug} tcard--${variant}" href="${url(`topics/${topic.slug}/`)}">
    <div class="tcard__body">
      <span class="tcard__serial">${topic.serial}</span>
      <p class="tcard__kicker">${esc(topic.kicker)}</p>
      <h3>${esc(topic.name)}</h3>
      <p class="tcard__desc">${esc(topic.description)}</p>
      <span class="tcard__more">${count} 篇深读 · 进入专题 ${icons.arrow}</span>
    </div>
    <div class="tcard__art">${image(topic.image, topic.imageAlt, { sizes: '(max-width: 900px) 100vw, 480px' })}</div>
  </a>`;
}

export function challengeArchiveCard(challenge, index) {
  return `<button class="chcard" type="button" data-challenge-load="${challenge.id}">
    <span class="chcard__index">${String(index + 1).padStart(2, '0')}</span>
    <span class="chcard__type">${esc(challenge.type)}</span>
    <h3>${esc(challenge.title)}</h3>
    <p>${esc(gradeLabel(challenge.grades))} · ${esc(difficultyLabel(challenge.difficulty))}</p>
    <span class="chcard__more">打开这道题 ${icons.arrow}</span>
  </button>`;
}

export function labCard(lab) {
  return `<a class="labcard" href="${url(`labs/#${lab.id}`)}">
    <span class="labcard__num">${lab.num}</span>
    <div class="labcard__art">${image(lab.image, lab.alt, { sizes: '(max-width: 720px) 100vw, 260px' })}</div>
    <h3>${esc(lab.title)}</h3>
    <p>${esc(lab.desc)}</p>
    <span class="labcard__more">动手试试 ${icons.arrow}</span>
  </a>`;
}

export const labs = [
  {
    id: 'fraction',
    num: '01',
    title: '分数比大小',
    desc: '拖动两条分数条，看看 2/3 和 3/5 到底谁更大。',
    image: 'lab-fraction',
    alt: '漂浮小岛上的分数圆形、分数条和绿色数字方块',
  },
  {
    id: 'area',
    num: '02',
    title: '面积与周长',
    desc: '改变长方形的长和宽，观察面积与周长怎样变化。',
    image: 'lab-area',
    alt: '网格纸上的长方形、卷尺和粉色面积标记',
  },
  {
    id: 'probability',
    num: '03',
    title: '抛硬币的规律',
    desc: '抛 10 次、100 次、1000 次，看正面比例怎样靠近一半。',
    image: 'lab-probability',
    alt: '硬币、骰子和统计柱形图组成的概率实验场景',
  },
  {
    id: 'sequence',
    num: '04',
    title: '数列生长机',
    desc: '换一条规则，拖动 n，看数列和图形一起长出来。',
    image: 'lab-sequence',
    alt: '彩色柱状图、圆点阵列和螺旋线组成的数列场景',
  },
];