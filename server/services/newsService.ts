import { processArticlesToStories } from '../../shared/pipeline.js';
import type { FeedResponse, RawArticle, TopicId } from '../../shared/types.js';
import { DemoNewsProvider } from '../providers/demoProvider.js';
import { NewsApiProvider } from '../providers/newsApiProvider.js';
import { RssNewsProvider } from '../providers/rssProvider.js';
import type { NewsProvider } from '../providers/types.js';
import { XHandleProvider } from '../providers/xProvider.js';

interface CacheEntry {
  expiresAt: number;
  response: FeedResponse;
}

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export class NewsService {
  private readonly liveProviders: NewsProvider[];
  private readonly demoProvider: DemoNewsProvider;
  private readonly cache = new Map<TopicId, CacheEntry>();

  constructor(
    liveProviders: NewsProvider[] = [
      new RssNewsProvider(),
      new NewsApiProvider(),
      new XHandleProvider(),
    ],
    demoProvider: DemoNewsProvider = new DemoNewsProvider()
  ) {
    this.liveProviders = liveProviders;
    this.demoProvider = demoProvider;
  }

  async getFeed(topic: TopicId, forceRefresh = false): Promise<FeedResponse> {
    if (!forceRefresh) {
      const cached = this.cache.get(topic);
      if (cached && cached.expiresAt > Date.now()) {
        return cached.response;
      }
    }

    const configuredLive = this.liveProviders.filter((p) => p.isConfigured());
    const activeNames: string[] = [];
    const liveArticles: RawArticle[] = [];

    if (configuredLive.length > 0) {
      const results = await Promise.allSettled(
        configuredLive.map(async (provider) => ({
          name: provider.name,
          articles: await provider.fetchByTopic(topic),
        }))
      );

      for (const res of results) {
        if (res.status === 'fulfilled' && res.value.articles.length > 0) {
          activeNames.push(res.value.name);
          liveArticles.push(...res.value.articles);
        }
      }
    }

    if (liveArticles.length > 0) {
      const stories = processArticlesToStories(liveArticles, topic, false);
      const response: FeedResponse = {
        topic,
        stories,
        mode: 'live',
        providersActive: activeNames,
        fetchedAt: new Date().toISOString(),
      };
      this.cache.set(topic, { expiresAt: Date.now() + CACHE_TTL_MS, response });
      return response;
    }

    // Graceful fallback to clearly labeled Demo data
    const demoArticles = await this.demoProvider.fetchByTopic(topic);
    const stories = processArticlesToStories(demoArticles, topic, true);
    const notice =
      process.env.BRIEFLINE_DEMO_ONLY === 'true'
        ? 'Demo mode is enabled via BRIEFLINE_DEMO_ONLY=true.'
        : 'Live feeds are currently unavailable or unconfigured; showing clearly labeled sample stories.';

    const response: FeedResponse = {
      topic,
      stories,
      mode: 'demo',
      providersActive: [this.demoProvider.name],
      fetchedAt: new Date().toISOString(),
      notice,
    };
    this.cache.set(topic, { expiresAt: Date.now() + 60_000, response });
    return response;
  }
}
