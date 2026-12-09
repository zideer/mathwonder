/**
 * Capture real screenshots of the running preview build.
 * Usage: `npm run preview` in one shell, `npm run screenshots` in another.
 * Output: docs/screenshots/*.webp
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const BASE = process.env.QA_BASE || 'http://localhost:4173/mathwonder/';
const OUT = path.resolve('docs/screenshots');

async function settle(page, selector) {
  await page.evaluate(async () => {
    await document.fonts.ready;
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
  if (selector) {
    await page.locator(selector).first().scrollIntoViewIfNeeded();
  }
  await page.waitForTimeout(450);
}

async function shot(page, route, file, { selector, wait } = {}) {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
  await settle(page, selector);
  if (wait) await page.waitForTimeout(wait);
  const buffer = await page.screenshot();
  await sharp(buffer).webp({ quality: 82 }).toFile(path.join(OUT, file));
  console.log(`saved docs/screenshots/${file}`);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await desktop.newPage();

  await shot(page, '', 'home-desktop.webp');
  await shot(page, 'explore/', 'explore-desktop.webp', { selector: '#explore-grid' });
  await shot(page, 'topics/detective/', 'topic-detective.webp');
  await shot(page, 'articles/weighing/', 'article-weighing.webp');
  await shot(page, 'challenge/', 'challenge-desktop.webp');
  await shot(page, 'labs/', 'labs-desktop.webp', { selector: '#fraction' });
  await shot(page, 'games/', 'games-desktop.webp', { selector: '.games-section' });

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const phone = await mobile.newPage();
  await shot(phone, '', 'home-mobile.webp');
  await shot(phone, 'articles/weighing/', 'article-mobile.webp');

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});