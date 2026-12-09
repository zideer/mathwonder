import { detectiveArticles } from './detective.js';
import { detectiveExtraArticles } from './detective-extra.js';
import { labArticles } from './lab.js';
import { labExtraArticles } from './lab-extra.js';
import { lifeArticles } from './life.js';
import { lifeExtraArticles } from './life-extra.js';
import { storyArticles } from './stories.js';
import { storyExtraArticles } from './stories-extra.js';
import { thinkingArticles } from './thinking.js';
import { thinkingExtraArticles } from './thinking-extra.js';
import { puzzleArticles } from './puzzle.js';
import { puzzleExtraArticles } from './puzzle-extra.js';
import { topics } from '../topics.js';

export const topicOrder = topics.map((topic) => topic.slug);

export const articles = [
  ...detectiveArticles,
  ...detectiveExtraArticles,
  ...labArticles,
  ...labExtraArticles,
  ...lifeArticles,
  ...lifeExtraArticles,
  ...storyArticles,
  ...storyExtraArticles,
  ...thinkingArticles,
  ...thinkingExtraArticles,
  ...puzzleArticles,
  ...puzzleExtraArticles,
];

const bySlug = new Map(articles.map((article) => [article.slug, article]));

export function getArticle(slug) {
  return bySlug.get(slug);
}

export function getTopicArticles(topicSlug) {
  return articles.filter((article) => article.topic === topicSlug);
}

export function getRelatedArticles(article, limit = 3) {
  const sameTopic = articles.filter(
    (item) => item.topic === article.topic && item.slug !== article.slug,
  );
  const others = articles.filter(
    (item) => item.topic !== article.topic && item.slug !== article.slug,
  );
  return [...sameTopic, ...others].slice(0, limit);
}

export function gradeLabel(grades) {
  const [min, max] = grades;
  if (min === max) return `${min} 年级`;
  return `${min}-${max} 年级`;
}

export const difficultyMeta = {
  1: { label: '轻松起步', short: '轻松', tone: 'mint' },
  2: { label: '进阶思考', short: '进阶', tone: 'sky' },
  3: { label: '挑战一下', short: '挑战', tone: 'orange' },
};

export function difficultyLabel(value) {
  return difficultyMeta[value]?.label ?? '进阶思考';
}

export function articlePath(slug) {
  return `articles/${slug}/`;
}