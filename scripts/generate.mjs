/**
 * Static site generator.
 *
 * The site is a Vite multi-page build: this script writes plain HTML for every
 * route (SEO friendly, refresh-safe on GitHub Pages), plus a client-side search
 * index and sitemap. `npm run build` runs this before `vite build`.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { site } from '../src/data/site.js';
import { topics } from '../src/data/topics.js';
import { articles, articlePath, getTopicArticles } from '../src/data/articles/index.js';
import { homePage } from './templates/home.mjs';
import { topicPage, articlePage, explorePage, aboutPage } from './templates/content.mjs';
import { challengePage, labsPage, gamesPage, notFoundPage } from './templates/play.mjs';
import { abs, url } from './templates/common.mjs';

const ROOT = process.cwd();

async function writePage(relativePath, html) {
  const file = path.join(ROOT, relativePath, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');
  console.log(`  ${relativePath || '/'}  (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
}

async function writeFileAt(relativePath, content) {
  const file = path.join(ROOT, relativePath);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

async function resetGenerated() {
  const generatedDirs = ['topics', 'articles', 'about', 'explore', 'challenge', 'labs', 'games', '404'];
  for (const dir of generatedDirs) {
    await rm(path.join(ROOT, dir), { recursive: true, force: true });
  }
  for (const file of ['index.html', '404.html', 'public/sitemap.xml', 'public/assets/data/search-index.json']) {
    await rm(path.join(ROOT, file), { force: true });
  }
}

async function buildSearchIndex() {
  const index = articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    eyebrow: article.eyebrow,
    topic: article.topic,
    topicName: topics.find((topic) => topic.slug === article.topic)?.name ?? '',
    tags: article.tags,
    grades: article.grades,
    minutes: article.minutes,
    difficulty: article.difficulty,
    url: url(articlePath(article.slug)),
    image: url(`assets/images/${article.image}-sm.webp`),
    imageAlt: article.imageAlt,
    text: [article.title, article.summary, article.eyebrow, ...(article.tags ?? [])].join(' '),
  }));
  await writeFileAt('public/assets/data/search-index.json', JSON.stringify(index));
  console.log(`  public/assets/data/search-index.json  (${index.length} articles)`);
}

async function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const routes = [
    { path: '', priority: '1.0', freq: 'weekly' },
    { path: 'explore/', priority: '0.9', freq: 'weekly' },
    { path: 'challenge/', priority: '0.9', freq: 'daily' },
    { path: 'labs/', priority: '0.8', freq: 'monthly' },
    { path: 'games/', priority: '0.8', freq: 'monthly' },
    { path: 'about/', priority: '0.5', freq: 'yearly' },
    ...topics.map((topic) => ({ path: `topics/${topic.slug}/`, priority: '0.8', freq: 'monthly' })),
    ...articles.map((article) => ({ path: articlePath(article.slug), priority: '0.7', freq: 'monthly' })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${abs(route.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.freq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  await writeFileAt('public/sitemap.xml', xml);
  console.log(`  public/sitemap.xml  (${routes.length} urls)`);
}

async function buildManifest() {
  const manifest = {
    name: `${site.name} 数学奇想岛`,
    short_name: '数学奇想岛',
    description: site.description,
    lang: 'zh-CN',
    start_url: url(),
    scope: url(),
    display: 'standalone',
    background_color: '#FFFBF2',
    theme_color: '#FFFBF2',
    icons: [
      { src: url('favicon.svg'), sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: url('apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
    ],
  };
  await writeFileAt('public/site.webmanifest', JSON.stringify(manifest, null, 2));
}

async function main() {
  await resetGenerated();
  console.log('Generating static pages…');

  await writePage('', homePage());
  await writePage('explore', explorePage());
  await writePage('challenge', challengePage());
  await writePage('labs', labsPage());
  await writePage('games', gamesPage());
  await writePage('about', aboutPage());
  await writeFileAt('404.html', notFoundPage());

  for (const topic of topics) {
    await writePage(`topics/${topic.slug}`, topicPage(topic));
  }

  for (const article of articles) {
    await writePage(articlePath(article.slug).replace(/\/$/, ''), articlePage(article));
  }

  await buildSearchIndex();
  await buildSitemap();
  await buildManifest();

  const summary = topics.map((topic) => `${topic.name}: ${getTopicArticles(topic.slug).length}`).join(' · ');
  console.log(`\nDone. ${articles.length} articles across ${topics.length} topics.`);
  console.log(summary);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});