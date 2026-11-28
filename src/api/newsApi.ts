import { DEMO_ARTICLES } from '../../shared/demoData.js';
import { processArticlesToStories } from '../../shared/pipeline.js';
import type { FeedResponse, TopicId } from '../../shared/types.js';

export async function fetchTopicFeed(topic: TopicId, refresh = false): Promise<FeedResponse> {
  try {
    const query = new URLSearchParams({ topic });
    if (refresh) query.set('refresh', 'true');

    const baseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
    const response = await fetch(`${baseUrl}/api/news?${query.toString()}`);
    if (!response.ok) {
      throw new Error(`Feed request failed (${response.status})`);
    }
    return (await response.json()) as FeedResponse;
  } catch {
    // Graceful offline / API-unavailable fallback: always clearly marked as Demo data
    const demoArticles = DEMO_ARTICLES.filter((article) => article.topics.includes(topic));
    return {
      topic,
      stories: processArticlesToStories(demoArticles, topic, true),
      mode: 'demo',
      providersActive: ['Demo Data (Offline Fallback)'],
      fetchedAt: new Date().toISOString(),
      notice: 'News API server is unreachable; displaying clearly labeled sample stories.',
    };
  }
}
