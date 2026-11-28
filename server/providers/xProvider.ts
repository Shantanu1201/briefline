import { cleanFeedText } from '../../shared/briefing.js';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { RawArticle, TopicId } from '../../shared/types.js';
import type { NewsProvider } from './types.js';

interface XUserResponse {
  data?: { id: string; username: string; name: string };
}

interface XTweetsResponse {
  data?: Array<{
    id: string;
    text: string;
    created_at?: string;
  }>;
}

function classifyTweetTopics(text: string): TopicId[] {
  const lower = text.toLowerCase();
  const matched: TopicId[] = [];
  for (const [topicId, def] of Object.entries(TOPIC_MAP) as Array<
    [TopicId, (typeof TOPIC_MAP)[TopicId]]
  >) {
    if (def.keywords.some((kw) => lower.includes(kw))) {
      matched.push(topicId);
    }
  }
  return matched.length > 0 ? matched.slice(0, 2) : ['economy-policy'];
}

/**
 * Official X (Twitter) API v2 provider for @ANI.
 * Requires X_BEARER_TOKEN in .env. Never scrapes or bypasses authentication.
 */
export class XHandleProvider implements NewsProvider {
  readonly id = 'x-ani';
  readonly name = 'ANI (@ANI on X)';
  private cachedUserId: string | null = null;
  private cachedTweets: { expiresAt: number; items: RawArticle[] } | null = null;

  isConfigured(): boolean {
    return (
      Boolean(process.env.X_BEARER_TOKEN?.trim()) &&
      process.env.BRIEFLINE_DEMO_ONLY !== 'true'
    );
  }

  async fetchByTopic(topic: TopicId): Promise<RawArticle[]> {
    const token = process.env.X_BEARER_TOKEN?.trim();
    if (!token || !this.isConfigured()) return [];

    const allTweets = await this.fetchRecentAniTweets(token);
    return allTweets.filter((t) => t.topics.includes(topic));
  }

  private async fetchRecentAniTweets(token: string): Promise<RawArticle[]> {
    if (this.cachedTweets && this.cachedTweets.expiresAt > Date.now()) {
      return this.cachedTweets.items;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    if (!this.cachedUserId) {
      const userRes = await fetch('https://api.x.com/2/users/by/username/ANI', {
        headers,
      });
      if (!userRes.ok) return [];
      const userJson = (await userRes.json()) as XUserResponse;
      if (!userJson.data?.id) return [];
      this.cachedUserId = userJson.data.id;
    }

    const tweetsRes = await fetch(
      `https://api.x.com/2/users/${this.cachedUserId}/tweets?max_results=20&exclude=retweets,replies&tweet.fields=created_at`,
      { headers }
    );
    if (!tweetsRes.ok) return [];

    const tweetsJson = (await tweetsRes.json()) as XTweetsResponse;
    const items = (tweetsJson.data ?? []).map((tweet): RawArticle => {
      const cleaned = cleanFeedText(tweet.text);
      const firstSentence = cleaned.split(/(?<=[.!?])\s+/)[0] || cleaned;
      const title =
        firstSentence.length > 130
          ? `${firstSentence.slice(0, 127).trimEnd()}...`
          : firstSentence;

      return {
        id: `x-ani-${tweet.id}`,
        title,
        url: `https://x.com/ANI/status/${tweet.id}`,
        publisher: 'ANI (@ANI on X)',
        publishedAt: tweet.created_at || new Date().toISOString(),
        description: cleaned,
        topics: classifyTweetTopics(cleaned),
        tags: ['Wire', 'ANI'],
        explicitBreaking: /\bbreaking\b/i.test(cleaned),
        isDemo: false,
      };
    });

    this.cachedTweets = {
      expiresAt: Date.now() + 5 * 60 * 1000,
      items,
    };
    return items;
  }
}
