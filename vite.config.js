import { defineConfig } from 'vite';
import { existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

/**
 * Collect every generated static page so Vite builds a real multi-page site.
 * Generated pages are produced by `npm run generate` before Vite starts.
 */
function collectHtmlInputs(root) {
  const inputs = {};
  const add = (file, name) => {
    const abs = resolve(root, file);
    if (existsSync(abs)) inputs[name] = abs;
  };

  add('index.html', 'home');
  add('404.html', 'not-found');

  const singles = ['about', 'challenge', 'explore', 'games', 'labs'];
  for (const dir of singles) add(`${dir}/index.html`, dir);

  for (const group of ['topics', 'articles']) {
    const base = join(root, group);
    if (!existsSync(base)) continue;
    for (const entry of readdirSync(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const file = `${group}/${entry.name}/index.html`;
      add(file, `${group}-${entry.name}`);
    }
  }

  return inputs;
}

export default defineConfig({
  base: '/mathwonder/',
  build: {
    rollupOptions: {
      input: collectHtmlInputs(process.cwd()),
    },
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
    open: false,
  },
});