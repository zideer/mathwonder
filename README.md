<p align="center">
  <img src="public/favicon.svg" width="88" height="88" alt="MathWonder logo">
</p>

<h1 align="center">MathWonder · 数学奇想岛</h1>

<p align="center">
  <strong>A magical math-thinking playground for Chinese primary schoolers (ages 6–12).</strong><br>
  为中国 1–6 年级孩子打造的数学思维探索网站。
</p>

<p align="center">
  <a href="https://zideer.github.io/mathwonder/"><strong>🌐 Live site</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

## 中文简介

数学奇想岛不刷题、不背公式。它用故事、生活场景、互动实验和逻辑谜题，带孩子从一个小小的问题出发，发现数字的秘密、图形的魔法和逻辑的力量。网站包含 6 大探索专题、45 篇原创深度文章、每日挑战、5 个小游戏和 4 个可视化数学实验，全部为纯静态页面，无需注册、无广告、不收集任何个人信息。

## Overview

MathWonder is a fully static, bilingual-friendly (Chinese-first) educational site that teaches mathematical **thinking** rather than rote practice. Every article starts from a real question, walks through the reasoning step by step, and ends with an interactive thinking task plus a verified answer and explanation. The site pairs long-form reading with a daily challenge, five browser games, and four drag-and-play visualization labs.

There is no backend, no account system, and no third-party tracking. Favorites, reading progress and challenge streaks live in `localStorage`, so the whole site deploys as plain files on GitHub Pages.

## Screenshots

All screenshots below are captured from the real production build with Playwright (`npm run screenshots`), not mockups.

| Desktop home | Mobile home |
| --- | --- |
| ![MathWonder home page on desktop](docs/screenshots/home-desktop.webp) | ![MathWonder home page on mobile](docs/screenshots/home-mobile.webp) |

| Topic page | Article page |
| --- | --- |
| ![Math Detective topic page](docs/screenshots/topic-detective.webp) | ![Balance scale article](docs/screenshots/article-weighing.webp) |

| Math labs | Mini games |
| --- | --- |
| ![Fraction comparison lab](docs/screenshots/labs-desktop.webp) | ![Number sequence game](docs/screenshots/games-desktop.webp) |

| Daily challenge | Explore & filter |
| --- | --- |
| ![Daily challenge page](docs/screenshots/challenge-desktop.webp) | ![Article explorer with filters](docs/screenshots/explore-desktop.webp) |

| Mobile article |
| --- |
| ![Article page on mobile](docs/screenshots/article-mobile.webp) |

## Features

### Content
- **45 original deep-dive articles** across six topics — each one includes an introduction, grade range, reading time, learning goals, a real-life scenario, step-by-step explanation, worked examples, a thinking task, and a verified answer with reasoning.
- **Six topic hubs**: Math Detective Agency, Math Lab, Everyday Math, Story House, Thinking Camp, and Challenge Island.
- Six topic landing pages with their own hero art, reading paths and curated article lists.
- Careful math and history: every answer was checked by hand; historical claims (π, zero, Fibonacci, Gauss) stick to established facts.

### Interactivity
- **Daily challenge** that rotates deterministically by date, with hint → answer → explanation reveals, an archive of 12 extra questions, completion tracking and a day streak.
- **Five mini games**: number sequences, shape sorting, fraction puzzles, digit memory, and logic cases. Keyboard-operable, no leaderboards, scores reset per session.
- **Four visualization labs**: draggable fraction bars with common-denominator comparison, area vs. perimeter grid, coin-flip probability simulation (1/10/100/1000 flips), and a growing-sequence visualizer (arithmetic, geometric, squares, Fibonacci).
- **Search** across titles, tags, and article text with a native `<dialog>`, hot keywords, and a `/` shortcut.
- **Filtering** by topic, grade band, difficulty and favorites, with URL state sync and sorting.
- **Favorites and reading progress** stored locally, plus a "continue reading" shelf and reading-progress bar.

### Engineering
- Static multi-page build (58 HTML files: 57 indexable routes plus a custom `404.html`) — article URLs work on refresh without SPA fallbacks.
- Original editorial design system: custom properties, hand-built components, no UI framework, no animation library.
- Responsive from 320 px phones to wide desktops; mobile navigation is a real, focus-managed menu.
- SEO: per-page titles, descriptions, canonical URLs, Open Graph metadata, `sitemap.xml`, `robots.txt`, and structured semantic HTML.
- Accessibility: skip links, alt text on every image, `aria-*` on all stateful controls, visible focus styles, keyboard support for tabs, dialogs and games.
- Playwright smoke suite: **221 checks** covering 20 routes, metadata, image integrity, overflow, console errors, every lab and game, search, filters, favorites, progress, the daily challenge, mobile layout, and the custom 404 page.

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Build | [Vite 6](https://vite.dev/) multi-page mode | Fast dev server, hashed assets, no runtime framework |
| Pages | Node ESM static generator (`scripts/generate.mjs`) | Content and templates stay separate; ships plain HTML |
| Client | Vanilla JavaScript ES modules | ~30 KB of app code, zero framework overhead |
| Styles | Hand-written CSS (7 files, custom properties) | Full control over the brand; no utility-class noise |
| Art | Original SVG scenes → WebP via `sharp` | Consistent clay-cartoon style, tiny payloads, no remote images |
| QA | Playwright + Chromium | Real-browser checks and reproducible screenshots |
| CI/CD | GitHub Actions → GitHub Pages | `npm run build` on every push to `main` |

## Project structure

```text
mathwonder/
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├── assets/art/                    # 56 original SVG illustration sources
├── docs/screenshots/              # Real screenshots used in this README
├── public/
│   ├── assets/images/             # 113 optimized WebP illustrations
│   ├── assets/data/               # Generated search index (git-ignored)
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── robots.txt
│   ├── sitemap.xml                # Generated (git-ignored)
│   ├── site.webmanifest
│   └── .nojekyll
├── scripts/
│   ├── generate.mjs               # Static site generator (pages + sitemap + search index)
│   ├── templates/                 # common / components / home / content / play templates
│   ├── art-scenes.mjs             # Illustration scene definitions
│   ├── art-articles.mjs
│   ├── art-library.mjs
│   ├── render-art.mjs             # SVG → WebP renderer (sharp)
│   ├── qa.mjs                     # Playwright end-to-end smoke tests
│   └── screenshots.mjs            # Captures docs/screenshots/*.webp
├── src/
│   ├── client/                    # shared, home, explore, article, challenge, labs, games
│   ├── data/                      # site, topics, articles/, challenges, games
│   └── styles/                    # base, layout, home, pages, labs, games, main
├── index.html                     # Generated (git-ignored, rebuilt in CI)
├── 404.html                       # Generated
├── about/ articles/ challenge/ explore/ games/ labs/ topics/   # Generated routes
├── vite.config.js
└── package.json
```

## Content architecture

| Topic | Route | Articles | Focus |
| --- | --- | ---: | --- |
| 数学侦探社 | `/topics/detective/` | 6 | number/shape patterns, truth-telling, balance weighing, river crossing, outfit combinations |
| 奇妙数学实验室 | `/topics/lab/` | 8 | fractions, area & perimeter, sequences, probability, symmetry, place value, triangles, infinity |
| 生活中的数学 | `/topics/life/` | 8 | supermarkets, calendars, kitchens, pocket money, sports, maps, architecture, fair games |
| 数学故事馆 | `/topics/stories/` | 8 | zero, π, Fibonacci, the golden ratio, Arabic numerals, Zu Chongzhi, Gauss, ancient civilisations |
| 思维训练营 | `/topics/thinking/` | 8 | observation, induction, reverse thinking, spatial reasoning, deduction, classification, models, multiple approaches |
| 数学挑战岛 | `/topics/puzzle/` | 7 | matchsticks, number riddles, logic grids, brain teasers, shape reasoning, scheduling, magic squares |

Every article file exports structured data (`slug`, `title`, `intro`, `grade`, `minutes`, `goals`, `sections`, `quiz`, …). `scripts/generate.mjs` renders that data through shared templates into static HTML, so adding an article means adding one data file — no manual page wiring.

## Image assets

- 56 original SVG scenes live in `assets/art/`; every full illustration and thumbnail is rendered from those sources, so the style stays consistent.
- 113 WebP files in `public/assets/images/` (≈ 1.1 MB total): 960×720 article/topic art, 480×360 thumbnails, a large hero and a 1200×630 Open Graph image.
- Files use descriptive names such as `hero-math-island.webp`, `topic-detective.webp`, `article-fraction-magic.webp`, `lab-probability.webp`.
- Pages use responsive `srcset`/`sizes`, explicit `width`/`height` to avoid layout shift, `loading="lazy"` below the fold, and meaningful `alt` text.
- There are **no remote image URLs** in HTML, CSS or JS.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
# 1. Install dependencies (Vite, sharp, Playwright)
npm install

# 2. Generate pages and start the dev server
npm run dev
# → http://localhost:5173/mathwonder/

# 3. Production build
npm run build

# 4. Preview the exact production output
npm run preview
# → http://localhost:4173/mathwonder/
```

### Verification & screenshots

With the preview server running in another terminal:

```bash
npm run qa           # Playwright smoke suite → 221 checks
npm run screenshots  # Refresh docs/screenshots/*.webp
npm run art          # Re-render WebP assets from assets/art/*.svg
```

## Deployment

The site is designed for **GitHub Pages via GitHub Actions** and a repository sub-path (`/mathwonder/`).

1. Push the repository to GitHub (`zideer/mathwonder`).
2. Open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually). `.github/workflows/deploy.yml` will:
   - install dependencies with `npm ci`,
   - run `npm run build` (static generation + Vite),
   - upload `dist/` as a Pages artifact,
   - deploy it with `actions/deploy-pages`.
4. The site becomes available at **https://zideer.github.io/mathwonder/**.

Notes:

- `vite.config.js` sets `base: '/mathwonder/'`, so every asset URL works under the repository sub-path.
- `public/.nojekyll` prevents Jekyll from stripping hashed asset folders.
- `404.html` is generated for unknown routes; article pages themselves are real static files, so refreshing them never falls back to a 404.
- No server-side runtime is required — the `dist/` folder can be hosted anywhere.

## SEO & accessibility

- Unique `<title>`, meta description, and canonical URL per page (canonical host: `https://zideer.github.io/mathwonder/`).
- Open Graph / Twitter meta for clean link previews.
- `sitemap.xml` and `robots.txt` generated at build time.
- Semantic landmarks (`header`, `nav`, `main`, `article`, `aside`, `footer`), one `h1` per page, ordered headings.
- All images have alt text; decorative SVG is `aria-hidden`.
- Buttons expose `aria-pressed`, `aria-expanded`, `aria-selected`; game tabs implement the WAI-ARIA tabs pattern with arrow-key navigation.
- Skip-to-content link, visible `:focus-visible` rings, reduced-motion media query.
- The site never asks for names, emails, or any personal data, and includes no ads or analytics.

## Roadmap

- Additional printable worksheets that pair with each article.
- More game levels and a classroom-friendly "no-score" presentation mode.
- Progressive Web App support for offline reading on shared school devices.
- Optional voice narration for younger readers (fully local, no tracking).
- More historical stories and non-Western mathematical traditions.

## Credits

Content, visual design, SVG illustrations and code in this repository were created for MathWonder. Fonts are the native system UI stack (`PingFang SC`, `Microsoft YaHei`, `Noto Sans SC` fallbacks) — no remote font files are downloaded.