/**
 * Home page. Deliberately editorial: a bespoke hero, a discovery column, a
 * bento-style topic map and a dark challenge band instead of a card wall.
 */
import { home, site } from '../../src/data/site.js';
import { topics } from '../../src/data/topics.js';
import { getArticle, gradeLabel, difficultyMeta, articlePath } from '../../src/data/articles/index.js';
import { layout, url, esc, icons, sectionHead, ctaBand } from './common.mjs';
import { articleCard, heroImage, image, topicCard, labCard, labs, difficultyDots } from './components.mjs';

function stats() {
  return `<div class="container"><ul class="stats" aria-label="网站内容概览">
    ${home.stats
      .map(
        (stat) => `<li class="stats__item"><span class="stats__value">${esc(stat.value)}</span><span class="stats__label">${esc(stat.label)}</span></li>`,
      )
      .join('')}
  </ul></div>`;
}

function hero() {
  return `<section class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>${esc(home.hero.eyebrow)}</p>
        <h1 class="hero__title">${esc(home.hero.title[0])}<span class="hero__title-accent">${esc(home.hero.title[1])}</span></h1>
        <p class="hero__lead">${esc(home.hero.subtitle)}</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${url(home.hero.primary.href)}">${esc(home.hero.primary.label)} ${icons.arrow}</a>
          <a class="btn btn--ghost" href="${url(home.hero.secondary.href)}">${esc(home.hero.secondary.label)}</a>
        </div>
        <ul class="hero__notes">${home.hero.notes.map((note) => `<li>${icons.check}${esc(note)}</li>`).join('')}</ul>
      </div>
      <div class="hero__visual">
        <span class="hero__blob" aria-hidden="true"></span>
        <figure class="hero__frame">
          ${heroImage()}
          <figcaption class="sr-only">MathWonder 原创插画：云海中的数学奇想岛</figcaption>
        </figure>
        <span class="hero__stamp">原创插画<span>45 篇深读</span></span>
        <div class="hero__badge" aria-hidden="true">
          <span class="hero__badge-symbol">π</span>
          <span class="hero__badge-text"><strong>3.14159…</strong><small>圆周率还没有尽头</small></span>
        </div>
        <span class="hero__spark hero__spark--one" aria-hidden="true">${icons.spark}</span>
        <span class="hero__spark hero__spark--two" aria-hidden="true">${icons.spark}</span>
      </div>
    </div>
    ${stats()}
  </section>`;
}

function discovery() {
  const pool = home.discoveryPool;
  const main = getArticle(pool[0].article);
  const sides = pool.slice(1);
  return `<section class="section discovery" id="discovery">
    <div class="container">
      ${sectionHead({
        eyebrow: home.discovery.eyebrow,
        title: home.discovery.title,
        description: home.discovery.description,
        action: `<a class="link-arrow" href="${url('explore/')}">浏览全部文章 ${icons.arrow}</a>`,
      })}
      <div class="discovery-layout">
        <a class="discovery-main" href="${url(articlePath(main.slug))}">
          <div class="discovery-main__media">
            ${image(main.image, main.imageAlt, { eager: true, sizes: '(max-width: 860px) 100vw, 520px' })}
            <span class="discovery-main__label">今日发现</span>
          </div>
          <div class="discovery-main__body">
            <span class="discovery-main__kicker">${esc(pool[0].kicker)}</span>
            <h3>${esc(main.title)}</h3>
            <p>${esc(pool[0].text)}</p>
            <span class="link-arrow">读这篇 ${icons.arrow}</span>
          </div>
        </a>
        <div class="discovery-side">
          ${sides
            .map((item) => {
              const article = getArticle(item.article);
              return `<a class="discovery-mini" href="${url(articlePath(article.slug))}">
                <span class="discovery-mini__thumb">${image(article.image, article.imageAlt, { sizes: '120px' })}</span>
                <span class="discovery-mini__copy">
                  <span class="discovery-mini__kicker">${esc(item.kicker)}</span>
                  <strong>${esc(article.title)}</strong>
                  <span class="discovery-mini__more">${article.minutes} 分钟 ${icons.arrow}</span>
                </span>
              </a>`;
            })
            .join('')}
          <blockquote class="discovery-quote">
            <span class="discovery-quote__mark" aria-hidden="true">“</span>
            <p>好的问题，比答案走得更远。</p>
            <footer>数学奇想岛 · 给每个好奇的孩子</footer>
          </blockquote>
        </div>
      </div>
    </div>
  </section>`;
}

function topicMap() {
  return `<section class="section topic-map" id="topics">
    <div class="container">
      ${sectionHead({
        eyebrow: home.topicsSection.eyebrow,
        title: home.topicsSection.title,
        description: home.topicsSection.description,
        action: `<a class="link-arrow" href="${url('explore/')}">按主题筛选 ${icons.arrow}</a>`,
      })}
      <div class="topic-bento">
        ${topics.map((topic) => topicCard(topic, { variant: topic.slug === 'detective' ? 'wide' : 'default' })).join('')}
      </div>
    </div>
  </section>`;
}

function featureLead(article) {
  const href = url(articlePath(article.slug));
  return `<article class="feature-lead">
    <a class="feature-lead__media" href="${href}" aria-label="阅读《${esc(article.title)}》">
      ${image(article.image, article.imageAlt, { sizes: '(max-width: 960px) 100vw, 640px' })}
    </a>
    <div class="feature-lead__body">
      <span class="feature-lead__flag">编辑首选</span>
      <div class="meta">
        <span class="meta__topic">${esc(article.eyebrow)}</span>
        <span class="meta__item">${icons.clock}${article.minutes} 分钟</span>
        <span class="meta__item">${esc(gradeLabel(article.grades))}</span>
        ${difficultyDots(article.difficulty)}
      </div>
      <h3><a href="${href}">${esc(article.title)}</a></h3>
      <p>${esc(article.summary)}</p>
      <a class="link-arrow" href="${href}">开始阅读 ${icons.arrow}</a>
    </div>
  </article>`;
}

function featureRow(article, index) {
  return `<a class="feature-row" href="${url(articlePath(article.slug))}">
    <span class="feature-row__num">${String(index + 1).padStart(2, '0')}</span>
    <span class="feature-row__thumb">${image(article.image, article.imageAlt, { sizes: '128px' })}</span>
    <span class="feature-row__copy">
      <span class="feature-row__kicker">${esc(article.eyebrow)} · ${esc(gradeLabel(article.grades))}</span>
      <strong>${esc(article.title)}</strong>
      <span class="feature-row__meta">${article.minutes} 分钟 · ${esc(difficultyMeta[article.difficulty].label)}</span>
    </span>
  </a>`;
}

function featured() {
  const [leadSlug, ...rest] = home.featuredSlugs;
  const lead = getArticle(leadSlug);
  return `<section class="section featured" id="featured">
    <div class="container">
      ${sectionHead({
        eyebrow: home.featured.eyebrow,
        title: home.featured.title,
        description: home.featured.description,
        action: `<a class="link-arrow" href="${url('explore/')}">更多好文章 ${icons.arrow}</a>`,
      })}
      <div class="featured-layout">
        ${featureLead(lead)}
        <div class="featured-list">
          ${rest.map((slug, index) => featureRow(getArticle(slug), index)).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function challengeBand() {
  return `<section class="section challenge-band" id="challenge">
    <div class="container">
      <div class="challenge-band__inner">
        <div class="challenge-band__copy">
          <p class="eyebrow eyebrow--light"><span class="eyebrow__spark">${icons.spark}</span>${esc(home.challengeSection.eyebrow)}</p>
          <h2>${esc(home.challengeSection.title)}</h2>
          <p>${esc(home.challengeSection.description)}</p>
          <ul class="challenge-band__steps">
            <li><span>1</span>自己先想 1 分钟</li>
            <li><span>2</span>卡住了看提示</li>
            <li><span>3</span>最后对答案与解析</li>
          </ul>
          <a class="btn btn--cream" href="${url('challenge/')}">进入每日挑战 ${icons.arrow}</a>
        </div>
        <div class="challenge-band__stage">
          <figure class="challenge-band__figure">
            ${image('topic-challenge', '漂浮小岛上的奖杯、骰子、火柴棒和谜题门', { sizes: '(max-width: 900px) 90vw, 440px' })}
          </figure>
          <div class="challenge-card challenge-card--home" id="home-challenge" data-home-challenge>
            <div class="challenge-card__head">
              <span class="challenge-card__tag">今日题目</span>
              <time class="challenge-card__date" data-challenge-date>正在读取日期…</time>
            </div>
            <h3 data-challenge-title>正在搬来今天的题目…</h3>
            <p class="challenge-card__question" data-challenge-question>数学小精灵正在加载，请稍候。</p>
            <div class="challenge-card__actions">
              <button class="btn btn--small btn--ghost" type="button" data-challenge-hint>${icons.hint} 看提示</button>
              <button class="btn btn--small btn--primary" type="button" data-challenge-answer>揭晓答案</button>
            </div>
            <div class="challenge-reveal" data-challenge-hint-box hidden></div>
            <div class="challenge-reveal challenge-reveal--answer" data-challenge-answer-box hidden></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function labSection() {
  return `<section class="section lab-section" id="lab">
    <div class="container">
      ${sectionHead({
        eyebrow: home.labSection.eyebrow,
        title: home.labSection.title,
        description: home.labSection.description,
        action: `<a class="link-arrow" href="${url('labs/')}">进入完整实验室 ${icons.arrow}</a>`,
      })}
      <div class="lab-panel">
        <div class="lab-panel__copy">
          <span class="lab-panel__label">实时实验 · 面积</span>
          <h3>把长方形拉长，面积会怎样变？</h3>
          <p>拖动下面的两个滑块。先猜一猜：周长变大时，面积一定也跟着变大吗？</p>
          <div class="lab-panel__controls">
            <label class="range-row"><span>宽 <b data-home-area-w-label>4</b> 格</span><input type="range" min="1" max="8" value="4" step="1" data-home-area-w aria-label="长方形的宽，单位格" /></label>
            <label class="range-row"><span>高 <b data-home-area-h-label>3</b> 格</span><input type="range" min="1" max="8" value="3" step="1" data-home-area-h aria-label="长方形的高，单位格" /></label>
          </div>
          <p class="lab-panel__readout">
            <span>面积 <strong data-home-area-area>12</strong> 格</span>
            <span>周长 <strong data-home-area-perimeter>14</strong> 格</span>
          </p>
        </div>
        <div class="lab-panel__stage">
          <div class="area-grid" data-home-area-grid aria-hidden="true"></div>
          <p class="lab-panel__tip">${icons.hint} 小提示：周长相等的长方形，越接近正方形，面积越大。</p>
        </div>
      </div>
      <div class="lab-links">${labs.map((lab) => labCard(lab)).join('')}</div>
    </div>
  </section>`;
}

function parentSection() {
  return `<section class="section parent-section">
    <div class="container parent-grid">
      <div class="parent-grid__intro">
        <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>${esc(home.parent.eyebrow)}</p>
        <h2>${esc(home.parent.title)}</h2>
        <a class="btn btn--ghost" href="${url(home.parent.cta.href)}">${esc(home.parent.cta.label)} ${icons.arrow}</a>
        <div class="parent-grid__mark" aria-hidden="true">${icons.compass}</div>
      </div>
      <div class="parent-grid__body">
        ${home.parent.paragraphs.map((text) => `<p>${esc(text)}</p>`).join('')}
        <ul class="parent-points">
          ${home.parent.points
            .map(
              (point, index) => `<li><span class="parent-points__num">${String(index + 1).padStart(2, '0')}</span><div><strong>${esc(point.title)}</strong><p>${esc(point.text)}</p></div></li>`,
            )
            .join('')}
        </ul>
      </div>
    </div>
  </section>`;
}

export function homePage() {
  const main = `${hero()}
  ${discovery()}
  ${topicMap()}
  ${featured()}
  ${challengeBand()}
  ${labSection()}
  ${parentSection()}
  ${ctaBand()}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${site.name} 数学奇想岛`,
    url: site.url,
    description: site.description,
    inLanguage: 'zh-CN',
    publisher: { '@type': 'Organization', name: site.name },
  };

  return layout({
    title: site.tagline,
    description: site.description,
    path: '',
    active: 'home',
    bodyClass: 'page-home',
    main,
    script: 'home',
    jsonLd,
    preload: `<link rel="preload" as="image" href="${url('assets/images/hero-math-island.webp')}" imagesrcset="${url('assets/images/hero-math-island-sm.webp')} 896w, ${url('assets/images/hero-math-island.webp')} 1792w" imagesizes="(max-width: 980px) 94vw, 620px" fetchpriority="high" />`,
  });
}