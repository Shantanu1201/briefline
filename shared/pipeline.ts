import { buildStoryBrief, cleanFeedText } from './briefing.js';
import { clusterArticles } from './deduplication.js';
import { assessArticleCluster, isMbaRelevant } from './ranking.js';
import type { RawArticle, StoryItem, StoryRegion, TopicId } from './types.js';

const INDIA_PUBLISHERS = new Set([
  'The Economic Times',
  'Mint',
  'The Times of India',
  'Hindustan Times',
  'ANI (@ANI on X)',
]);

const INDIA_TEXT_PATTERN =
  /\b(india|indian|rbi|sebi|sensex|nifty|rupee|mumbai|delhi|bengaluru|hyderabad|chennai|kolkata|gst|pli|bcci|ipl|tata|reliance|adani|mahindra|infosys|tcs|wipro|upi)\b/i;

function inferStoryRegion(article: RawArticle): StoryRegion {
  if (article.region) return article.region;
  const text = `${article.title} ${article.description ?? ''}`;
  if (INDIA_PUBLISHERS.has(article.publisher)) {
    return 'india';
  }
  if (INDIA_TEXT_PATTERN.test(text)) {
    return 'india';
  }
  return 'international';
}

/**
 * Produces a richer ~60% context summary for Page 2 story cards
 * without inventing details beyond the available feed text.
 */
function createFeedSummary(article: RawArticle): string {
  const cleaned = cleanFeedText(article.description);
  if (!cleaned) {
    return `Published by ${article.publisher}. Open the brief or original article for details.`;
  }
  if (cleaned.length <= 380) return cleaned;

  const truncated = cleaned.slice(0, 377);
  const lastPeriod = truncated.lastIndexOf('.');
  if (lastPeriod > 200) {
    return truncated.slice(0, lastPeriod + 1);
  }
  return `${truncated.trimEnd()}...`;
}

export function processArticlesToStories(
  rawArticles: RawArticle[],
  topic: TopicId
): StoryItem[] {
  const relevantArticles = rawArticles.filter((article) =>
    isMbaRelevant(article, topic)
  );
  const clusters = clusterArticles(relevantArticles);

  const stories: StoryItem[] = clusters.map((cluster) => {
    const assessment = assessArticleCluster(cluster, topic);
    const { primary, related, distinctPublishers, allTopics, allTags } = cluster;
    const brief = buildStoryBrief(
      primary,
      assessment.whyItMatters,
      distinctPublishers
    );
    const region = inferStoryRegion(primary);

    return {
      id: primary.id,
      headline: primary.title,
      publisher: primary.publisher,
      publishedAt: primary.publishedAt,
      url: primary.url,
      summary: createFeedSummary(primary),
      topics: Array.from(allTopics),
      tags: Array.from(allTags).slice(0, 3),
      region,
      isBreaking: assessment.isBreaking,
      isTrending: assessment.isTrending,
      whyItMatters: assessment.whyItMatters,
      rankingReason: assessment.rankingReason,
      relevanceScore: assessment.score,
      relatedCoverage: related,
      brief,
    };
  });

  return stories.sort((a, b) => b.relevanceScore - a.relevanceScore);
}
