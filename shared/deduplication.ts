import type { RawArticle, RelatedCoverage } from './types.js';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'by', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
  'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might',
  'says', 'said', 'over', 'after', 'amid', 'into', 'than', 'its', 'their', 'india',
  'indian', 'new', 'report', 'reports', 'here', 'why', 'what', 'how', 'more', 'this',
  'that', 'these', 'those', 'up', 'down', 'out', 'about', 'against', 'between'
]);

export function tokenizeHeadline(title: string): Set<string> {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
  return new Set(cleaned);
}

export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const token of a) {
    if (b.has(token)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export interface ArticleCluster {
  primary: RawArticle;
  related: RelatedCoverage[];
  distinctPublishers: number;
  allTopics: Set<RawArticle['topics'][number]>;
  allTags: Set<string>;
}

/**
 * Groups articles covering the same event across publishers.
 * Chooses the article with the richest description (or earliest/most authoritative)
 * as the primary item while retaining links to all other publishers' coverage.
 */
export function clusterArticles(articles: RawArticle[]): ArticleCluster[] {
  const clusters: Array<{
    tokens: Set<string>;
    items: RawArticle[];
  }> = [];

  for (const article of articles) {
    const tokens = tokenizeHeadline(article.title);
    let matchedCluster: (typeof clusters)[number] | undefined;

    for (const cluster of clusters) {
      // Exact URL match or high headline similarity
      const sameUrl = cluster.items.some((item) => item.url === article.url);
      if (sameUrl) {
        matchedCluster = cluster;
        break;
      }
      const similarity = jaccardSimilarity(tokens, cluster.tokens);
      if (similarity >= 0.45) {
        matchedCluster = cluster;
        break;
      }
    }

    if (matchedCluster) {
      // Avoid duplicate exact URLs from the same feed
      if (!matchedCluster.items.some((i) => i.url === article.url)) {
        matchedCluster.items.push(article);
      }
    } else {
      clusters.push({ tokens, items: [article] });
    }
  }

  return clusters.map((cluster) => {
    // Pick the item with the longest description (or curatedBrief) as primary
    const sorted = [...cluster.items].sort((a, b) => {
      const aRichness = (a.curatedBrief ? 500 : 0) + (a.description?.length ?? 0);
      const bRichness = (b.curatedBrief ? 500 : 0) + (b.description?.length ?? 0);
      if (bRichness !== aRichness) return bRichness - aRichness;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

    const primary = sorted[0];
    const related: RelatedCoverage[] = sorted.slice(1).map((item) => ({
      publisher: item.publisher,
      title: item.title,
      url: item.url,
      publishedAt: item.publishedAt,
    }));

    const publishers = new Set(sorted.map((i) => i.publisher));
    const allTopics = new Set(sorted.flatMap((i) => i.topics));
    const allTags = new Set(sorted.flatMap((i) => i.tags));

    return {
      primary,
      related,
      distinctPublishers: publishers.size,
      allTopics,
      allTags,
    };
  });
}
