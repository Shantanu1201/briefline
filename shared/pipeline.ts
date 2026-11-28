import { buildStoryBrief, cleanFeedText } from './briefing.js';
import { clusterArticles } from './deduplication.js';
import { assessArticleCluster } from './ranking.js';
import type { RawArticle, StoryItem, TopicId } from './types.js';

function createFeedSummary(article: RawArticle): string {
  if (article.curatedBrief?.whatHappened?.[0]) {
    return article.curatedBrief.whatHappened[0];
  }
  const cleaned = cleanFeedText(article.description);
  if (!cleaned) {
    return `Published by ${article.publisher}. Open the brief or original article for details.`;
  }
  if (cleaned.length <= 200) return cleaned;
  return `${cleaned.slice(0, 197).trimEnd()}...`;
}

export function processArticlesToStories(
  rawArticles: RawArticle[],
  topic: TopicId,
  isDemoMode: boolean
): StoryItem[] {
  const clusters = clusterArticles(rawArticles);

  const stories: StoryItem[] = clusters.map((cluster) => {
    const assessment = assessArticleCluster(cluster, topic);
    const { primary, related, distinctPublishers, allTopics, allTags } = cluster;
    const brief = buildStoryBrief(primary, assessment.whyItMatters, distinctPublishers);

    return {
      id: primary.id,
      headline: primary.title,
      publisher: primary.publisher,
      publishedAt: primary.publishedAt,
      url: primary.url,
      summary: createFeedSummary(primary),
      topics: Array.from(allTopics),
      tags: Array.from(allTags).slice(0, 3),
      isBreaking: assessment.isBreaking,
      isTrending: assessment.isTrending,
      whyItMatters: assessment.whyItMatters,
      rankingReason: assessment.rankingReason,
      relevanceScore: assessment.score,
      relatedCoverage: related,
      brief,
      isDemo: isDemoMode || Boolean(primary.isDemo),
    };
  });

  return stories.sort((a, b) => b.relevanceScore - a.relevanceScore);
}
