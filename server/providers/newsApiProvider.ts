import { cleanFeedText } from '../../shared/briefing.js';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { RawArticle, TopicId } from '../../shared/types.js';
import type { NewsProvider } from './types.js';

const TOPIC_QUERIES: Record<TopicId, string> = {
  'finance-markets': 'India markets OR RBI OR Sensex OR Nifty OR banking',
  'business-strategy': 'India corporate OR merger OR acquisition OR Tata OR Reliance',
  'economy-policy': 'India economy OR GDP OR inflation OR GST OR policy',
  technology: 'India technology OR AI OR semiconductor OR IT services',
  'marketing-brands': 'India consumer brands OR FMCG OR retail OR D2C',
  'startups-entrepreneurship': 'India startup OR venture funding OR unicorn OR IPO',
  sports: 'India sports OR cricket OR IPL OR BCCI OR Olympics',
  'leadership-people': 'India CEO OR board governance OR hiring OR leadership',
  india: 'India business OR economy OR RBI OR corporate OR Sensex',
  international: 'global economy OR Federal Reserve OR tariffs OR Wall Street OR corporate',
};

interface NewsApiResponse {
  status: string;
  articles?: Array<{
    source?: { name?: string };
    title?: string;
    description?: string;
    url?: string;
    publishedAt?: string;
  }>;
}

/**
 * Optional licensed API provider using NewsAPI.org when NEWSAPI_KEY is configured in .env.
 */
export class NewsApiProvider implements NewsProvider {
  readonly id = 'newsapi';
  readonly name = 'NewsAPI.org';

  isConfigured(): boolean {
    return Boolean(process.env.NEWSAPI_KEY?.trim());
  }

  async fetchByTopic(topic: TopicId): Promise<RawArticle[]> {
    const apiKey = process.env.NEWSAPI_KEY?.trim();
    if (!apiKey || !this.isConfigured()) return [];

    const query = encodeURIComponent(TOPIC_QUERIES[topic]);
    const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=15`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'X-Api-Key': apiKey,
        },
      });
      if (!response.ok) return [];

      const data = (await response.json()) as NewsApiResponse;
      if (data.status !== 'ok' || !Array.isArray(data.articles)) return [];

      return data.articles
        .map((item, idx): RawArticle | null => {
          const title = cleanFeedText(item.title);
          const link = item.url?.trim() ?? '';
          const publisher = item.source?.name?.trim() || 'NewsAPI Source';
          if (!title || !link || title === '[Removed]') return null;

          const description = cleanFeedText(item.description);
          return {
            id: `newsapi-${topic}-${idx}-${Buffer.from(link).toString('base64url').slice(0, 10)}`,
            title,
            url: link,
            publisher,
            publishedAt: item.publishedAt || new Date().toISOString(),
            description: description || undefined,
            topics: [topic],
            tags: [TOPIC_MAP[topic].cue],
            explicitBreaking: /\bbreaking\b/i.test(title),
          };
        })
        .filter((a): a is RawArticle => a !== null);
    } finally {
      clearTimeout(timeout);
    }
  }
}
