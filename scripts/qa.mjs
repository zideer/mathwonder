/**
 * Lightweight end-to-end smoke tests for the built site.
 * Usage: start `npm run preview` and run `npm run qa`.
 */
import { chromium } from 'playwright';

const BASE = process.env.QA_BASE || 'http://localhost:4173/mathwonder/';
const CANONICAL_BASE = 'https://zideer.github.io/mathwonder/';
const results = [];
let failures = 0;

function pass(name, detail = '') {
  results.push(`  ok  ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(name, detail = '') {
  failures += 1;
  results.push(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
}

function check(name, condition, detail = '') {
  if (condition) pass(name, detail);
  else fail(name, detail);
}

async function settle(page) {
  await page.waitForTimeout(220);
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

async function inspectPage(page, path) {
  const errors = [];
  const onConsole = (message) => {
    if (message.type() === 'error') errors.push(message.text());
  };
  const onPageError = (error) => errors.push(error.message);
  const onFailed = (request) => errors.push(`request failed: ${request.url()}`);
  page.on('console', onConsole);
  page.on('pageerror', onPageError);
  page.on('requestfailed', onFailed);

  const response = await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
  await settle(page);
  check(`${path || '/'} loads`, Boolean(response && response.ok()), `status ${response?.status()}`);

  const meta = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content || '',
    h1: document.querySelector('h1')?.textContent?.trim() || '',
    canonical: document.querySelector('link[rel="canonical"]')?.href || '',
  }));
  check(`${path || '/'} title`, meta.title.length > 4, meta.title);
  check(`${path || '/'} description`, meta.description.length > 20, `${meta.description.length} chars`);
  check(`${path || '/'} h1`, meta.h1.length > 1, meta.h1.slice(0, 40));
  check(`${path || '/'} canonical`, meta.canonical === `${CANONICAL_BASE}${path}`, meta.canonical);

  await scrollThrough(page);
  // Force lazy images to start loading, then wait until every image settles.
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.loading = 'eager';
    });
    await Promise.all(
      Array.from(document.images).map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 4000);
        });
      }),
    );
  });
  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );
  check(`${path || '/'} images`, broken.length === 0, broken.slice(0, 2).join(', '));

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(`${path || '/'} no horizontal overflow`, overflow <= 1, `${overflow}px`);

  const missingAlt = await page.evaluate(
    () => Array.from(document.images).filter((img) => !img.hasAttribute('alt')).length,
  );
  check(`${path || '/'} image alt attributes`, missingAlt === 0, `${missingAlt} missing`);

  check(`${path || '/'} console clean`, errors.length === 0, errors.slice(0, 2).join(' | '));

  page.off('console', onConsole);
  page.off('pageerror', onPageError);
  page.off('requestfailed', onFailed);
  return { errors };
}

async function main() {
  const browser = await chromium.launch();

  /* ---------------------------------------------------------- content pages */
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();

  const pages = [
    '',
    'explore/',
    'challenge/',
    'labs/',
    'games/',
    'about/',
    'topics/detective/',
    'topics/lab/',
    'topics/life/',
    'topics/stories/',
    'topics/thinking/',
    'topics/puzzle/',
    'articles/weighing/',
    'articles/zero-story/',
    'articles/number-riddle/',
    'articles/river-crossing/',
    'articles/infinity-hotel/',
    'articles/zu-chongzhi/',
    'articles/chicken-rabbit/',
    'articles/magic-square/',
  ];
  for (const path of pages) {
    await inspectPage(page, path);
  }

  /* ------------------------------------------------------------------- home */
  await page.goto(`${BASE}`, { waitUntil: 'networkidle' });
  await settle(page);

  const challengeTitle = await page.locator('[data-home-challenge] [data-challenge-title]').textContent();
  check('home daily challenge loaded', !challengeTitle.includes('正在'), challengeTitle);
  await page.locator('[data-home-challenge] [data-challenge-hint]').click();
  check(
    'home challenge hint reveals',
    await page.locator('[data-home-challenge] [data-challenge-hint-box]').isVisible(),
  );
  await page.locator('[data-home-challenge] [data-challenge-answer]').click();
  check(
    'home challenge answer reveals',
    await page.locator('[data-home-challenge] [data-challenge-answer-box]').isVisible(),
  );

  const beforeArea = await page.locator('[data-home-area-area]').textContent();
  await page.locator('[data-home-area-h]').fill('6');
  await page.locator('[data-home-area-h]').dispatchEvent('input');
  const afterArea = await page.locator('[data-home-area-area]').textContent();
  check('home mini area lab reacts', beforeArea !== afterArea, `${beforeArea} → ${afterArea}`);

  /* ----------------------------------------------------------------- search */
  await page.locator('[data-search-open]').first().click();
  await page.waitForTimeout(500);
  check('search dialog opens', await page.locator('#search-dialog').isVisible());
  await page.locator('#site-search').fill('分数');
  await page.waitForTimeout(400);
  const searchCount = await page.locator('[data-search-results] a').count();
  check('search returns results', searchCount > 0, `${searchCount} matches`);
  await page.locator('[data-search-close]').click();
  check('search dialog closes', !(await page.locator('#search-dialog').isVisible()));

  /* ---------------------------------------------------------------- explore */
  await page.goto(`${BASE}explore/`, { waitUntil: 'networkidle' });
  await settle(page);
  check(
    'explore starts with 45 cards',
    (await page.locator('#explore-grid [data-article-card]:visible').count()) === 45,
  );
  await page.locator('[data-filter-topic="detective"]').click();
  const detectiveCards = await page.locator('#explore-grid [data-article-card]:visible').count();
  check('explore topic filter', detectiveCards === 6, `${detectiveCards} cards`);
  await page.locator('[data-filter-grade]').selectOption('6');
  await page.waitForTimeout(250);
  const gradeCards = await page.locator('#explore-grid [data-article-card]:visible').count();
  check('explore grade filter combines', gradeCards > 0 && gradeCards <= detectiveCards, `${gradeCards} cards`);
  await page.locator('[data-filter-reset]').first().click();
  await page.waitForTimeout(250);
  check(
    'explore reset restores 45',
    (await page.locator('#explore-grid [data-article-card]:visible').count()) === 45,
  );

  await page.locator('#explore-grid [data-article-card] [data-fav]').first().click();
  await page.waitForTimeout(200);
  const favCount = await page.locator('[data-fav-count]').textContent();
  check('favourite saved', favCount === '1', `${favCount} saved`);
  await page.locator('[data-filter-fav]').click();
  await page.waitForTimeout(250);
  check(
    'favourites-only filter',
    (await page.locator('#explore-grid [data-article-card]:visible').count()) === 1,
  );

  /* ---------------------------------------------------------------- article */
  await page.goto(`${BASE}articles/weighing/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.locator('[data-quiz-hint]').click();
  check('article quiz hint', await page.locator('[data-quiz-hint-box]').isVisible());
  await page.locator('[data-quiz-answer]').click();
  check('article quiz answer', await page.locator('[data-quiz-answer-box]').isVisible());
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.6));
  await page.waitForTimeout(600);
  const progress = await page.evaluate(() => {
    const raw = localStorage.getItem('mw:progress');
    return raw ? JSON.parse(raw) : {};
  });
  check('reading progress saved', Object.keys(progress).length > 0, Object.keys(progress).join(', '));
  const width = await page.evaluate(
    () => document.querySelector('[data-read-progress] span')?.style.width,
  );
  check('progress bar grows', width && parseFloat(width) > 0, width);

  /* -------------------------------------------------------------- challenge */
  await page.goto(`${BASE}challenge/`, { waitUntil: 'networkidle' });
  await settle(page);
  const firstTitle = await page.locator('[data-challenge-page] [data-challenge-title]').textContent();
  check('challenge loaded', !firstTitle.includes('正在'), firstTitle);
  await page.locator('[data-challenge-page] [data-challenge-hint]').click();
  check(
    'challenge hint',
    await page.locator('[data-challenge-page] [data-challenge-hint-box]').isVisible(),
  );
  await page.locator('[data-challenge-page] [data-challenge-answer]').click();
  check(
    'challenge answer',
    await page.locator('[data-challenge-page] [data-challenge-answer-box]').isVisible(),
  );
  await page.locator('[data-challenge-done]').click();
  await page.waitForTimeout(300);
  check(
    'challenge streak recorded',
    (await page.locator('[data-streak-count]').first().textContent()) === '1',
  );
  await page.locator('[data-challenge-load]').nth(3).click();
  await page.waitForTimeout(500);
  const practiceTitle = await page.locator('[data-challenge-page] [data-challenge-title]').textContent();
  check('challenge archive loads a question', practiceTitle !== firstTitle, practiceTitle);

  /* -------------------------------------------------------------------- labs */
  await page.goto(`${BASE}labs/`, { waitUntil: 'networkidle' });
  await settle(page);
  const fractionBefore = await page.locator('[data-fraction-result]').textContent();
  await page.locator('[data-fraction="a"] [data-fraction-den]').fill('4');
  await page.locator('[data-fraction="a"] [data-fraction-den]').dispatchEvent('input');
  await page.waitForTimeout(250);
  const fractionAfter = await page.locator('[data-fraction-result]').textContent();
  check('fraction lab reacts', fractionBefore !== fractionAfter, fractionAfter.trim());

  await page.locator('[data-area-w]').fill('9');
  await page.locator('[data-area-w]').dispatchEvent('input');
  await page.waitForTimeout(250);
  check(
    'area lab updates',
    (await page.locator('[data-area-value]').textContent()) === '36',
    await page.locator('[data-area-value]').textContent(),
  );

  await page.locator('[data-coin-flip="10"]').click();
  await page.waitForTimeout(300);
  check(
    'probability lab flips coins',
    (await page.locator('[data-coin-total]').textContent()) === '10',
  );

  await page.locator('[data-seq-type]').selectOption('fibonacci');
  await page.waitForTimeout(300);
  const chips = await page.locator('[data-seq-chips] span').allTextContents();
  check('sequence lab fibonacci', chips.slice(0, 6).join(',') === '1,1,2,3,5,8', chips.join(','));

  /* ------------------------------------------------------------------- games */
  await page.goto(`${BASE}games/`, { waitUntil: 'networkidle' });
  await settle(page);
  const seqOptions = await page.locator('[data-seq-options] .seq-option').count();
  check('sequence game renders options', seqOptions === 4, `${seqOptions} options`);

  await page.locator('[data-game-tab="shapes"]').click();
  await page.waitForTimeout(250);
  check(
    'game tabs switch',
    await page.locator('[data-game-panel="shapes"]').isVisible(),
  );
  const token = page.locator('[data-shape-tray] .shape-token').first();
  const kind = await token.getAttribute('data-kind');
  await token.click();
  await page.locator(`[data-shape-bucket="${kind}"]`).click();
  await page.waitForTimeout(250);
  check(
    'shape sorting works',
    (await page.locator('[data-shape-done]').textContent()) === '1',
  );

  await page.locator('[data-game-tab="fraction"]').click();
  await page.waitForTimeout(250);
  const pieces = await page.locator('[data-fraction-pieces] .fraction-piece').count();
  check('fraction game builds pieces', pieces >= 3, `${pieces} pieces`);

  await page.locator('[data-game-tab="memory"]').click();
  await page.waitForTimeout(200);
  await page.locator('[data-memory-start]').click();
  await page.waitForTimeout(2600);
  const memoryEnabled = await page.locator('[data-memory-input]').isEnabled();
  check('memory game enables input', memoryEnabled);
  await page.locator('[data-memory-input]').fill('000000');
  await page.locator('[data-memory-submit]').click();
  await page.waitForTimeout(250);
  check(
    'memory game gives feedback',
    (await page.locator('[data-memory-feedback]').textContent()).length > 4,
  );

  await page.locator('[data-game-tab="logic"]').click();
  await page.waitForTimeout(250);
  check(
    'logic game renders a case',
    (await page.locator('[data-logic-case]').textContent()).includes('案'),
  );

  /* ------------------------------------------------------------------ mobile */
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const phone = await mobile.newPage();
  await phone.goto(`${BASE}`, { waitUntil: 'networkidle' });
  await settle(phone);
  const mobileOverflow = await phone.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check('mobile home no overflow', mobileOverflow <= 1, `${mobileOverflow}px`);
  await phone.locator('[data-menu-toggle]').click();
  await phone.waitForTimeout(300);
  check('mobile menu opens', await phone.locator('[data-mobile-menu]').isVisible());
  await phone.locator('[data-mobile-menu] a').first().click();
  await phone.waitForTimeout(500);
  check('mobile menu link navigates', phone.url().includes('/topics/detective/'));

  const phoneOverflow = await phone.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check('mobile topic no overflow', phoneOverflow <= 1, `${phoneOverflow}px`);

  /* --------------------------------------------------------------- 404 page */
  await page.goto(`${BASE}404.html`, { waitUntil: 'networkidle' });
  await settle(page);
  const nfTitle = await page.title();
  const nfH1 = (await page.locator('.notfound h1').textContent()).replace(/\s/g, '');
  check('custom 404.html renders', nfTitle.includes('页面走丢了') && nfH1 === '404', `${nfTitle} / ${nfH1}`);
  const nfImagesOk = await page.evaluate(() =>
    Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
  );
  check('404 page images load', nfImagesOk);
  check(
    '404 page links home',
    (await page.locator('.notfound__actions a').first().getAttribute('href')) === '/mathwonder/',
  );

  const response404 = await page.goto(`${BASE}articles/not-a-real-island/`, { waitUntil: 'networkidle' });
  const heading = await page.locator('h1').first().textContent().catch(() => '');
  check('unknown route gets a page', Boolean(response404), heading.slice(0, 30));

  await browser.close();

  console.log(results.join('\n'));
  console.log(`\n${results.length - failures} checks passed, ${failures} failed.`);
  if (failures) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});