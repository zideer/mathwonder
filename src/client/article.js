/**
 * Article reader: scroll progress, table of contents highlighting, quiz reveals
 * and link sharing. Reading position is remembered locally.
 */
import { saveProgress, toast } from './shared.js';

const article = document.querySelector('.article-page');
const slugParts = window.location.pathname.split('/').filter(Boolean);
const slug = slugParts[slugParts.indexOf('articles') + 1] || '';
const title = document.querySelector('.article-header h1')?.textContent?.trim() || '';
const cover = document.querySelector('.article-header__figure img')?.getAttribute('src') || '';
const bar = document.querySelector('[data-read-progress] span');

let lastPercent = 0;
let ticking = false;

function measure() {
  ticking = false;
  if (!article) return;
  const rect = article.getBoundingClientRect();
  const total = Math.max(article.offsetHeight - window.innerHeight * 0.4, 1);
  const scrolled = Math.min(Math.max(-rect.top + window.innerHeight * 0.15, 0), total);
  const percent = Math.round((scrolled / total) * 100);
  lastPercent = percent;
  if (bar) bar.style.width = `${percent}%`;
  if (slug && percent > 2) {
    saveProgress(slug, { title, image: cover, percent: percent > 96 ? 100 : percent });
  }
}

function initProgress() {
  if (!article) return;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(measure);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  measure();
  window.addEventListener('pagehide', () => {
    if (slug) saveProgress(slug, { title, image: cover, percent: lastPercent > 96 ? 100 : lastPercent });
  });
}

function initToc() {
  const links = Array.from(document.querySelectorAll('.toc__list a'));
  if (!links.length) return;

  const targets = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  const highlight = (activeLink) => {
    links.forEach((link) => {
      const isActive = link.getAttribute('href') === activeLink.getAttribute('href');
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  if (!('IntersectionObserver' in window)) {
    highlight(links[0]);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const targetId = visible[0].target.id;
      const match = targets.find(({ el }) => el.id === targetId);
      if (match) highlight(match.link);
    },
    { rootMargin: '-18% 0px -68% 0px', threshold: [0, 1] },
  );

  targets.forEach(({ el }) => observer.observe(el));
}

function initQuiz() {
  const hintBtn = document.querySelector('[data-quiz-hint]');
  const hintBox = document.querySelector('[data-quiz-hint-box]');
  const answerBtn = document.querySelector('[data-quiz-answer]');
  const answerBox = document.querySelector('[data-quiz-answer-box]');

  hintBtn?.addEventListener('click', () => {
    if (!hintBox) return;
    const show = hintBox.hidden;
    hintBox.hidden = !show;
    hintBtn.setAttribute('aria-expanded', String(show));
    hintBtn.lastChild.textContent = show ? ' 收起提示' : ' 给一点提示';
  });

  answerBtn?.addEventListener('click', () => {
    if (!answerBox) return;
    const show = answerBox.hidden;
    answerBox.hidden = !show;
    answerBtn.setAttribute('aria-expanded', String(show));
    answerBtn.textContent = show ? '收起答案与解析' : '查看答案与解析';
  });
}

function copyLink() {
  const url = window.location.href;
  const done = () => toast('链接已复制，可以分享给同学或家长。');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(() => fallbackCopy(url, done));
  } else {
    fallbackCopy(url, done);
  }
}

function fallbackCopy(text, done) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.append(area);
  area.select();
  try {
    document.execCommand('copy');
    done();
  } catch (error) {
    toast('复制失败，请手动复制浏览器地址。');
  } finally {
    area.remove();
  }
}

function initShare() {
  document.querySelectorAll('[data-share]').forEach((button) => {
    button.addEventListener('click', copyLink);
  });
}

initProgress();
initToc();
initQuiz();
initShare();