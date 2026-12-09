/**
 * Renders every illustration scene to WebP.
 *
 * The scenes are hand-built SVG "clay world" compositions (see art-library.mjs).
 * We keep the SVG sources in assets/art/ for future editing, and ship only the
 * optimised WebP files inside public/assets/images/.
 *
 * Usage:
 *   node scripts/render-art.mjs              # render everything
 *   node scripts/render-art.mjs hero topic   # render names containing a filter
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { heroScene, topicScenes, labScenes } from './art-scenes.mjs';
import { articleScenes } from './art-articles.mjs';

const ROOT = process.cwd();
const ART_DIR = path.join(ROOT, 'assets', 'art');
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'images');

const filters = process.argv.slice(2).map((s) => s.toLowerCase());

function wanted(name) {
  if (filters.length === 0) return true;
  return filters.some((f) => name.toLowerCase().includes(f));
}

async function renderSvg(svg, name, width, height, quality) {
  const svgPath = path.join(ART_DIR, `${name}.svg`);
  await writeFile(svgPath, svg, 'utf8');

  const base = sharp(Buffer.from(svg), { density: 144 });
  const meta = await base.metadata();
  const scale = (meta.width ?? width) / width;

  const large = path.join(OUT_DIR, `${name}.webp`);
  await base
    .clone()
    .resize(width, height, { fit: 'cover' })
    .webp({ quality, effort: 5 })
    .toFile(large);

  // Half-size variant for phones and dense grids.
  await base
    .clone()
    .resize(Math.round(width / 2), Math.round(height / 2), { fit: 'cover' })
    .webp({ quality: Math.max(72, quality - 6), effort: 4 })
    .toFile(path.join(OUT_DIR, `${name}-sm.webp`));

  const info = await sharp(large).metadata();
  console.log(`  ${name}.webp  ${info.width}x${info.height}  (${Math.round(scale * 100)}% raster)`);
}

async function renderOg() {
  const hero = path.join(OUT_DIR, 'hero-math-island.webp');
  await sharp(hero)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(OUT_DIR, 'og-mathwonder.webp'));
  console.log('  og-mathwonder.webp  1200x630');
}

async function main() {
  await mkdir(ART_DIR, { recursive: true });
  await mkdir(OUT_DIR, { recursive: true });

  const jobs = [];
  if (wanted('hero-math-island')) {
    jobs.push({ name: 'hero-math-island', svg: heroScene(), w: 1792, h: 1024, q: 86 });
  }
  for (const [name, scene] of Object.entries({ ...topicScenes, ...labScenes, ...articleScenes })) {
    if (wanted(name)) jobs.push({ name, svg: scene(), w: 960, h: 720, q: 82 });
  }

  console.log(`Rendering ${jobs.length} scene(s)…`);
  for (const job of jobs) {
    await renderSvg(job.svg, job.name, job.w, job.h, job.q);
  }
  if (wanted('hero-math-island')) await renderOg();
  console.log('Done.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});