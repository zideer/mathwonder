/**
 * Content pages: topic hubs, article reader, explore index and about.
 */
import { site, aboutPage as aboutCopy } from '../../src/data/site.js';
import { topics, getTopic } from '../../src/data/topics.js';
import {
  articles,
  getTopicArticles,
  getArticle,
  getRelatedArticles,
  gradeLabel,
  difficultyMeta,
  articlePath,
} from '../../src/data/articles/index.js';
import { layout, url, esc, icons, sectionHead, breadcrumb, ctaBand, abs } from './common.mjs';
import { articleCard, articleMeta, difficultyDots, favoriteButton, image, heroImage } from './components.mjs';

/* ------------------------------------------------------------------ topic */

export function topicPage(topic) {
  const list = getTopicArticles(topic.slug);
  const [lead, ...rest] = list;
  const others = topics.filter((item) => item.slug !== topic.slug);
  const main = `<section class="topic-hero topic-hero--${topic.accent}">
    <span class="topic-hero__serial" aria-hidden="true">${topic.serial}</span>
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url() }, { label: topic.name }])}
      <div class="topic-hero__grid">
        <div class="topic-hero__copy">
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>探索主题 ${topic.serial} · ${esc(topic.kicker)}</p>
          <h1>${esc(topic.name)}</h1>
          <p class="topic-hero__tagline">${esc(topic.tagline)}</p>
          <p class="topic-hero__desc">${esc(topic.description)}</p>
          <div class="topic-hero__chips">
            <span>${icons.book}${list.length} 篇深读</span>
            <span>${icons.compass}适合 ${esc(topic.grades)}</span>
            ${topic.skills.map((skill) => `<span class="chip chip--soft">${esc(skill)}</span>`).join('')}
          </div>
          <div class="topic-hero__actions">
            <a class="btn btn--primary" href="#articles">开始阅读 ${icons.arrowDown}</a>
            <a class="btn btn--ghost" href="${url('explore/')}">浏览全部文章</a>
          </div>
        </div>
        <figure class="topic-hero__figure">
          ${image(topic.image, topic.imageAlt, { eager: true, sizes: '(max-width: 900px) 92vw, 520px' })}
          <figcaption>${esc(topic.prompt)}</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section topic-guide">
    <div class="container topic-guide__inner">
      <div class="topic-guide__note">
        <span class="topic-guide__label">这个专题怎么玩</span>
        <p>${esc(topic.prompt)}</p>
        <span class="topic-guide__hint">${icons.hint} 遇到卡住的地方，先看提示，再看答案。允许自己慢慢想。</span>
      </div>
      <div class="topic-guide__skills">
        <span class="topic-guide__label">会练到的能力</span>
        <ul>${topic.skills.map((skill, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span>${esc(skill)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="section section--tight" id="articles">
    <div class="container">
      ${sectionHead({
        eyebrow: '专题阅读',
        title: `${list.length} 篇文章，从好奇走到理解`,
        description: '可以按顺序读，也可以挑最感兴趣的一篇开始。每篇都配有思考题和完整解析。',
        action: `<a class="link-arrow" href="${url('explore/')}">按年级筛选 ${icons.arrow}</a>`,
      })}
      <div class="article-grid article-grid--topic">
        ${articleCard(lead, { wide: true })}
        ${rest.map((article) => articleCard(article)).join('')}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      ${sectionHead({ eyebrow: '继续探索', title: '换一座小岛，换一种思路', description: '六个专题不是关卡，而是六扇门。哪一扇都通向真正的数学思考。' })}
      <div class="topic-mini-grid">
        ${others
          .map(
            (item) => `<a class="topic-mini topic-mini--${item.accent}" href="${url(`topics/${item.slug}/`)}">
              <span class="topic-mini__serial">${item.serial}</span>
              <span class="topic-mini__body"><strong>${esc(item.name)}</strong><small>${esc(item.tagline)}</small></span>
              ${icons.arrow}
            </a>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;

  return layout({
    title: topic.name,
    description: topic.description,
    path: `topics/${topic.slug}/`,
    active: topic.slug,
    bodyClass: `page-topic page-topic--${topic.accent}`,
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: topic.name,
      description: topic.description,
      url: abs(`topics/${topic.slug}/`),
      inLanguage: 'zh-CN',
      isPartOf: { '@type': 'WebSite', name: `${site.name} 数学奇想岛`, url: site.url },
    },
  });
}

/* ---------------------------------------------------------------- article */

function tocList(article) {
  const items = [
    { href: '#intro', label: '开场' },
    { href: '#goals', label: '阅读目标' },
    ...article.sections.map((section, index) => ({ href: `#section-${index + 1}`, label: section.title })),
    { href: '#example', label: article.example.title },
    { href: '#quiz', label: '轮到你思考' },
  ];
  return items.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`).join('');
}

function sectionBlock(section, index) {
  return `<section class="prose-section" id="section-${index + 1}">
    <h2><span class="prose-section__num">${String(index + 1).padStart(2, '0')}</span>${esc(section.title)}</h2>
    ${section.paras.map((para) => `<p>${esc(para)}</p>`).join('')}
    ${section.list ? `<ul class="prose-list">${section.list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
    ${section.tip ? `<aside class="prose-tip"><span class="prose-tip__icon">${icons.hint}</span><div><strong>${esc(section.tip.title)}</strong><p>${esc(section.tip.text)}</p></div></aside>` : ''}
  </section>`;
}

export function articlePage(article) {
  const topic = getTopic(article.topic);
  const siblings = getTopicArticles(article.topic);
  const index = siblings.findIndex((item) => item.slug === article.slug);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const related = getRelatedArticles(article, 3);
  const href = url(articlePath(article.slug));

  const main = `<div class="read-progress" data-read-progress aria-hidden="true"><span></span></div>
  <article class="article-page">
    <div class="container">
      ${breadcrumb([
        { label: '首页', href: url() },
        { label: topic.name, href: url(`topics/${topic.slug}/`) },
        { label: article.eyebrow },
      ])}
      <header class="article-header">
        <div class="article-header__copy">
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>${esc(topic.name)} · ${esc(article.eyebrow)}</p>
          <h1>${esc(article.title)}</h1>
          <p class="article-header__summary">${esc(article.summary)}</p>
          <div class="article-header__meta">
            <span class="chip chip--${topic.accent}">${esc(topic.name)}</span>
            <span class="meta__item">${icons.clock}${article.minutes} 分钟</span>
            <span class="meta__item">${esc(gradeLabel(article.grades))}</span>
            ${difficultyDots(article.difficulty)}
          </div>
          <div class="article-actions">
            ${favoriteButton(article.slug, article.title, { className: 'favbtn--article' })}
            <button class="btn btn--small btn--ghost" type="button" data-share>${icons.share} 复制链接</button>
            <a class="btn btn--small btn--ghost" href="${url(`topics/${topic.slug}/`)}">返回专题</a>
          </div>
        </div>
        <figure class="article-header__figure">
          ${image(article.image, article.imageAlt, { eager: true, sizes: '(max-width: 900px) 92vw, 520px' })}
        </figure>
      </header>

      <div class="article-layout">
        <aside class="article-aside">
          <nav class="toc" aria-label="本文目录">
            <p class="toc__title">本文目录</p>
            <ol class="toc__list">${tocList(article)}</ol>
          </nav>
          <div class="article-aside__note">
            <span>${icons.shield}</span>
            <p>本文不收集任何信息。收藏和阅读进度只保存在你的浏览器里。</p>
          </div>
        </aside>

        <div class="article-main">
          <details class="toc-mobile">
            <summary>${icons.book} 查看本文目录</summary>
            <ol class="toc__list">${tocList(article)}</ol>
          </details>

          <p class="article-intro" id="intro">${esc(article.intro)}</p>

          <section class="goals-box" id="goals" aria-labelledby="goals-title">
            <div class="goals-box__head"><span>${icons.compass}</span><h2 id="goals-title">读完这篇，你会</h2></div>
            <ul>${article.goals.map((goal) => `<li>${icons.check}<span>${esc(goal)}</span></li>`).join('')}</ul>
          </section>

          <section class="scenario-box" aria-labelledby="scenario-title">
            <span class="scenario-box__label">生活场景</span>
            <h2 id="scenario-title">${esc(article.scenario.title)}</h2>
            <p>${esc(article.scenario.text)}</p>
          </section>

          ${article.sections.map(sectionBlock).join('')}

          <section class="example-box" id="example" aria-labelledby="example-title">
            <div class="example-box__head">
              <span class="example-box__tag">一起做一道</span>
              <h2 id="example-title">${esc(article.example.title)}</h2>
            </div>
            <p class="example-box__question">${esc(article.example.question)}</p>
            <ol class="example-box__steps">${article.example.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
            <p class="example-box__answer"><span>答案</span>${esc(article.example.answer)}</p>
          </section>

          <section class="quiz-box" id="quiz" aria-labelledby="quiz-title">
            <div class="quiz-box__head">
              <span class="quiz-box__tag">轮到你思考</span>
              <h2 id="quiz-title">先别翻答案，试着自己来</h2>
            </div>
            <p class="quiz-box__question">${esc(article.quiz.question)}</p>
            <div class="quiz-box__actions">
              <button class="btn btn--small btn--ghost" type="button" data-quiz-hint aria-expanded="false">${icons.hint} 给一点提示</button>
              <button class="btn btn--small btn--primary" type="button" data-quiz-answer aria-expanded="false">查看答案与解析</button>
            </div>
            <div class="quiz-reveal quiz-reveal--hint" data-quiz-hint-box hidden><strong>提示</strong><p>${esc(article.quiz.hint)}</p></div>
            <div class="quiz-reveal quiz-reveal--answer" data-quiz-answer-box hidden>
              <p class="quiz-reveal__answer"><span>答案</span>${esc(article.quiz.answer)}</p>
              <strong>解析</strong><p>${esc(article.quiz.explain)}</p>
            </div>
          </section>

          <footer class="article-footer">
            <div class="article-footer__tags">
              <span class="article-footer__label">关键词</span>
              ${article.tags.map((tag) => `<span class="chip chip--soft">${esc(tag)}</span>`).join('')}
            </div>
            <div class="article-footer__actions">
              ${favoriteButton(article.slug, article.title, { className: 'favbtn--article' })}
              <button class="btn btn--small btn--ghost" type="button" data-share>${icons.share} 复制链接</button>
            </div>
          </footer>

          <nav class="article-pager" aria-label="同专题文章">
            ${
              prev
                ? `<a class="article-pager__item" href="${url(articlePath(prev.slug))}"><span>上一篇</span><strong>${esc(prev.title)}</strong></a>`
                : `<span class="article-pager__item article-pager__item--empty"></span>`
            }
            ${
              next
                ? `<a class="article-pager__item article-pager__item--next" href="${url(articlePath(next.slug))}"><span>下一篇</span><strong>${esc(next.title)}</strong></a>`
                : `<a class="article-pager__item article-pager__item--next" href="${url(`topics/${topic.slug}/`)}"><span>读完了</span><strong>回到 ${esc(topic.name)}</strong></a>`
            }
          </nav>
        </div>
      </div>
    </div>
  </article>

  <section class="section section--tight related-section">
    <div class="container">
      ${sectionHead({ eyebrow: '顺着读下去', title: '这三篇，也许你会喜欢', action: `<a class="link-arrow" href="${url(`topics/${topic.slug}/`)}">回到 ${esc(topic.name)} ${icons.arrow}</a>` })}
      <div class="article-grid">${related.map((item) => articleCard(item)).join('')}</div>
    </div>
  </section>`;

  return layout({
    title: article.title,
    description: article.summary,
    path: articlePath(article.slug),
    active: article.topic,
    bodyClass: 'page-article',
    main,
    script: 'article',
    ogType: 'article',
    ogImage: `assets/images/${article.image}.webp`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        image: abs(`assets/images/${article.image}.webp`),
        inLanguage: 'zh-CN',
        author: { '@type': 'Organization', name: site.name },
        publisher: { '@type': 'Organization', name: `${site.name} 数学奇想岛` },
        mainEntityOfPage: abs(articlePath(article.slug)),
        isPartOf: { '@type': 'WebSite', name: `${site.name} 数学奇想岛`, url: site.url },
        about: article.tags,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: site.url },
          { '@type': 'ListItem', position: 2, name: topic.name, item: abs(`topics/${topic.slug}/`) },
          { '@type': 'ListItem', position: 3, name: article.title, item: abs(articlePath(article.slug)) },
        ],
      },
    ],
  });
}

/* ---------------------------------------------------------------- explore */

export function explorePage() {
  const gradeButtons = [1, 2, 3, 4, 5, 6].map((g) => `<option value="${g}">${g} 年级</option>`).join('');
  const topicChips = `<button class="filter-chip is-active" type="button" data-filter-topic="all" aria-pressed="true">全部主题</button>${topics
    .map(
      (topic) =>
        `<button class="filter-chip filter-chip--${topic.accent}" type="button" data-filter-topic="${topic.slug}" aria-pressed="false">${esc(topic.name)}</button>`,
    )
    .join('')}`;

  const main = `<section class="page-hero page-hero--explore">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url() }, { label: '探索全部' }])}
      <div class="page-hero__grid">
        <div>
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>内容地图</p>
          <h1>找到适合你的那一篇</h1>
          <p class="page-hero__lead">${articles.length} 篇原创深读，按年级、专题和难度慢慢挑。也可以直接搜一个你好奇的词。</p>
        </div>
        <div class="page-hero__side">
          <span class="page-hero__number">${articles.length}</span>
          <p>篇文章<br />六个专题<br />全部免费</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight explore-section">
    <div class="container">
      <div class="continue-slot" data-continue hidden></div>
      <div class="explore-toolbar">
        <div class="explore-search">
          <span class="explore-search__icon">${icons.search}</span>
          <input type="search" id="explore-search" placeholder="搜索标题、标签或关键词…" autocomplete="off" aria-label="搜索文章" />
          <button class="explore-search__clear" type="button" data-search-clear aria-label="清空搜索" hidden>${icons.close}</button>
        </div>
        <div class="explore-toolbar__row">
          <div class="filter-chips" role="group" aria-label="按主题筛选">${topicChips}</div>
          <div class="filter-selects">
            <label class="select-wrap"><span class="sr-only">按年级筛选</span><select data-filter-grade><option value="all">全部年级</option>${gradeButtons}</select></label>
            <label class="select-wrap"><span class="sr-only">按难度筛选</span><select data-filter-level><option value="all">全部难度</option><option value="1">轻松起步</option><option value="2">进阶思考</option><option value="3">挑战一下</option></select></label>
            <label class="select-wrap"><span class="sr-only">排序方式</span><select data-sort><option value="recommend">推荐顺序</option><option value="grade">年级从低到高</option><option value="minutes">阅读时间从短到长</option></select></label>
            <button class="fav-filter" type="button" data-filter-fav aria-pressed="false">${icons.bookmark} 我的收藏 <span class="fav-filter__count" data-fav-count>0</span></button>
          </div>
        </div>
        <div class="explore-status">
          <p><strong data-result-count>${articles.length}</strong> 篇文章</p>
          <button class="link-arrow" type="button" data-filter-reset hidden>清除筛选 ${icons.close}</button>
        </div>
      </div>

      <div class="article-grid" id="explore-grid">${articles.map((article) => articleCard(article)).join('')}</div>
      <div class="empty-state" data-empty hidden>
        <span class="empty-state__mark">?</span>
        <h2>这片海域暂时没有小岛</h2>
        <p>换一个关键词，或放宽年级和难度试试。也许下一篇就在不远处。</p>
        <button class="btn btn--primary" type="button" data-filter-reset>清除所有筛选</button>
      </div>
    </div>
  </section>`;

  return layout({
    title: '探索全部文章',
    description: `按年级、专题和难度浏览 MathWonder 数学奇想岛的 ${articles.length} 篇原创数学思维文章，支持关键词搜索与收藏。`,
    path: 'explore/',
    active: 'explore',
    bodyClass: 'page-explore',
    main,
    script: 'explore',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '探索全部文章',
      url: abs('explore/'),
      inLanguage: 'zh-CN',
      hasPart: articles.map((article) => ({
        '@type': 'Article',
        headline: article.title,
        url: abs(articlePath(article.slug)),
      })),
    },
  });
}

/* ------------------------------------------------------------------ about */

export function aboutPage() {
  const main = `<section class="about-hero">
    <div class="container about-hero__grid">
      <div class="about-hero__copy">
        <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>${esc(aboutCopy.eyebrow)}</p>
        <h1>${esc(aboutCopy.title)}</h1>
        <p class="about-hero__intro">${esc(aboutCopy.intro)}</p>
        <div class="about-hero__actions">
          <a class="btn btn--primary" href="${url('explore/')}">去看看文章 ${icons.arrow}</a>
          <a class="btn btn--ghost" href="#safety">隐私与安全</a>
        </div>
      </div>
      <figure class="about-hero__figure">
        ${heroImage(false)}
        <figcaption>数学奇想岛，一座由问题建成的岛。</figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--tight about-story">
    <div class="container about-narrow">
      <p class="eyebrow">我们为什么做这座岛</p>
      <h2>数学本来是一件很迷人的事</h2>
      <div class="about-story__body">
        ${aboutCopy.story.map((para) => `<p>${esc(para)}</p>`).join('')}
      </div>
    </div>
  </section>

  <section class="section about-principles">
    <div class="container">
      ${sectionHead({ eyebrow: '我们的三条原则', title: '不追求更快，只追求真的懂', description: '这三条原则决定了我们选什么题、怎么写解析，也决定了这座岛不做什么。' })}
      <div class="principle-grid">
        ${aboutCopy.principles
          .map(
            (item, index) => `<div class="principle principle--${item.color}">
              <span class="principle__num">${String(index + 1).padStart(2, '0')}</span>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.text)}</p>
            </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      ${sectionHead({ eyebrow: '写给三种读者', title: '孩子、家长和老师，都能各取所需', description: '同一个小岛，三种不同的走法。' })}
      <div class="audience-grid">
        ${aboutCopy.audience
          .map(
            (item, index) => `<div class="audience-card">
              <span class="audience-card__icon">${[icons.compass, icons.home, icons.book][index]}</span>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.text)}</p>
            </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" id="safety">
    <div class="container safety-panel">
      <div class="safety-panel__head">
        <span class="safety-panel__icon">${icons.shield}</span>
        <div>
          <p class="eyebrow">隐私与安全</p>
          <h2>${esc(aboutCopy.safety.title)}</h2>
        </div>
      </div>
      <ul class="safety-panel__list">${aboutCopy.safety.list.map((item) => `<li>${icons.check}<span>${esc(item)}</span></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container about-narrow">
      ${sectionHead({ eyebrow: '常见问题', title: '你可能还想知道' })}
      <div class="faq-list">
        ${aboutCopy.faq
          .map(
            (item) => `<details class="faq-item"><summary>${esc(item.q)}<span class="faq-item__plus" aria-hidden="true"></span></summary><p>${esc(item.a)}</p></details>`,
          )
          .join('')}
      </div>
    </div>
  </section>
  ${ctaBand()}`;

  return layout({
    title: '关于数学奇想岛',
    description: 'MathWonder 数学奇想岛是一个面向中国 1-6 年级小学生的免费数学思维网站：用故事、生活场景、互动实验和逻辑谜题，陪孩子真正理解数学。',
    path: 'about/',
    active: 'about',
    bodyClass: 'page-about',
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: '关于数学奇想岛',
      url: abs('about/'),
      inLanguage: 'zh-CN',
    },
  });
}