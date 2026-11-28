import { XMLParser } from 'fast-xml-parser';
import { cleanFeedText } from '../../shared/briefing.js';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { RawArticle, TopicId } from '../../shared/types.js';
import type { NewsProvider } from './types.js';

export interface RssFeedSource {
  publisher: string;
  url: string;
  topics: TopicId[];
  defaultTag: string;
}

/**
 * Official public RSS feeds from Indian business & general news publishers.
 * Additional publishers can be added to this registry without changing ranking or UI logic.
 */
export const RSS_FEED_REGISTRY: RssFeedSource[] = [
  // The Economic Times
  {
    publisher: 'The Economic Times',
    url: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
    topics: ['finance-markets', 'india'],
    defaultTag: 'Markets',
  },
  {
    publisher: 'The Economic Times',
    url: 'https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms',
    topics: ['economy-policy', 'india'],
    defaultTag: 'Economy',
  },
  {
    publisher: 'The Economic Times',
    url: 'https://economictimes.indiatimes.com/news/company/rssfeeds/2143429.cms',
    topics: ['business-strategy', 'leadership-people', 'india'],
    defaultTag: 'Corporate',
  },
  {
    publisher: 'The Economic Times',
    url: 'https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms',
    topics: ['technology', 'startups-entrepreneurship', 'india'],
    defaultTag: 'Tech',
  },
  {
    publisher: 'The Economic Times',
    url: 'https://economictimes.indiatimes.com/industry/services/advertising/rssfeeds/13354120.cms',
    topics: ['marketing-brands', 'india'],
    defaultTag: 'Brands & Media',
  },

  // Mint (Livemint)
  {
    publisher: 'Mint',
    url: 'https://www.livemint.com/rss/markets',
    topics: ['finance-markets', 'india'],
    defaultTag: 'Markets',
  },
  {
    publisher: 'Mint',
    url: 'https://www.livemint.com/rss/companies',
    topics: ['business-strategy', 'leadership-people', 'startups-entrepreneurship', 'india'],
    defaultTag: 'Companies',
  },
  {
    publisher: 'Mint',
    url: 'https://www.livemint.com/rss/economy',
    topics: ['economy-policy', 'india'],
    defaultTag: 'Policy & Macro',
  },
  {
    publisher: 'Mint',
    url: 'https://www.livemint.com/rss/technology',
    topics: ['technology', 'india'],
    defaultTag: 'Technology',
  },
  {
    publisher: 'Mint',
    url: 'https://www.livemint.com/rss/sports',
    topics: ['sports'],
    defaultTag: 'Sports',
  },

  // The Times of India
  {
    publisher: 'The Times of India',
    url: 'https://timesofindia.indiatimes.com/rssfeeds/1898055.cms',
    topics: ['business-strategy', 'economy-policy', 'finance-markets', 'marketing-brands', 'india'],
    defaultTag: 'India Business',
  },
  {
    publisher: 'The Times of India',
    url: 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms',
    topics: ['technology'],
    defaultTag: 'Tech',
  },
  {
    publisher: 'The Times of India',
    url: 'https://timesofindia.indiatimes.com/rssfeeds/4719148.cms',
    topics: ['sports'],
    defaultTag: 'Sports',
  },

  // Hindustan Times
  {
    publisher: 'Hindustan Times',
    url: 'https://www.hindustantimes.com/feeds/rss/business/rssfeed.xml',
    topics: ['finance-markets', 'business-strategy', 'economy-policy', 'startups-entrepreneurship', 'india'],
    defaultTag: 'Business',
  },
  {
    publisher: 'Hindustan Times',
    url: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml',
    topics: ['economy-policy', 'leadership-people', 'india'],
    defaultTag: 'India',
  },
  {
    publisher: 'Hindustan Times',
    url: 'https://www.hindustantimes.com/feeds/rss/technology/rssfeed.xml',
    topics: ['technology'],
    defaultTag: 'Tech',
  },
  {
    publisher: 'Hindustan Times',
    url: 'https://www.hindustantimes.com/feeds/rss/sports/rssfeed.xml',
    topics: ['sports'],
    defaultTag: 'Sports',
  },

  // CNBC
  {
    publisher: 'CNBC',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147',
    topics: ['business-strategy', 'marketing-brands', 'leadership-people', 'international'],
    defaultTag: 'Global Business',
  },
  {
    publisher: 'CNBC',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664',
    topics: ['finance-markets', 'international'],
    defaultTag: 'Global Markets',
  },
  {
    publisher: 'CNBC',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=19854910',
    topics: ['technology', 'startups-entrepreneurship', 'international'],
    defaultTag: 'Tech',
  },
  {
    publisher: 'CNBC',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100727362',
    topics: ['economy-policy', 'international'],
    defaultTag: 'World Economy',
  },

  // The Washington Post
  {
    publisher: 'The Washington Post',
    url: 'https://feeds.washingtonpost.com/rss/business',
    topics: ['business-strategy', 'finance-markets', 'economy-policy', 'technology', 'international'],
    defaultTag: 'Global Business',
  },
  {
    publisher: 'The Washington Post',
    url: 'https://feeds.washingtonpost.com/rss/world',
    topics: ['economy-policy', 'leadership-people', 'international'],
    defaultTag: 'World',
  },
  {
    publisher: 'The Washington Post',
    url: 'https://feeds.washingtonpost.com/rss/sports',
    topics: ['sports'],
    defaultTag: 'Sports',
  },

  // The New Yorker
  {
    publisher: 'The New Yorker',
    url: 'https://www.newyorker.com/feed/news',
    topics: ['business-strategy', 'economy-policy', 'leadership-people', 'marketing-brands', 'international'],
    defaultTag: 'Analysis',
  },
  {
    publisher: 'The New Yorker',
    url: 'https://www.newyorker.com/feed/tech',
    topics: ['technology', 'international'],
    defaultTag: 'Tech & Culture',
  },

  // Al Jazeera
  {
    publisher: 'Al Jazeera',
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    topics: ['economy-policy', 'business-strategy', 'international'],
    defaultTag: 'Global Affairs',
  },
];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: true,
});

function inferTopics(text: string, fallbackTopics: TopicId[]): TopicId[] {
  const lower = text.toLowerCase();
  const matched: TopicId[] = [];

  for (const [topicId, def] of Object.entries(TOPIC_MAP) as Array<[TopicId, (typeof TOPIC_MAP)[TopicId]]>) {
    if (def.keywords.some((kw) => lower.includes(kw))) {
      matched.push(topicId);
    }
  }

  for (const fb of fallbackTopics) {
    if (!matched.includes(fb)) matched.push(fb);
  }

  return matched.slice(0, 3);
}

function hasExplicitBreakingSignal(title: string, categoryRaw: unknown): boolean {
  const titleLower = title.toLowerCase();
  if (/\bbreaking\b|\bbreaking news\b|\bjust in\b/.test(titleLower)) {
    return true;
  }
  const categories = Array.isArray(categoryRaw) ? categoryRaw : categoryRaw ? [categoryRaw] : [];
  return categories.some((c) => typeof c === 'string' && /\bbreaking\b/i.test(c));
}

function normalizeDate(rawDate: unknown): string {
  if (typeof rawDate === 'string') {
    const parsed = new Date(rawDate);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  return new Date().toISOString();
}

export class RssNewsProvider implements NewsProvider {
  readonly id = 'official-rss';
  readonly name = 'Official Publisher RSS (ET, Mint, TOI)';

  isConfigured(): boolean {
    return process.env.BRIEFLINE_ENABLE_RSS !== 'false';
  }

  async fetchByTopic(topic: TopicId): Promise<RawArticle[]> {
    if (!this.isConfigured()) return [];

    const relevantFeeds = RSS_FEED_REGISTRY.filter((feed) => feed.topics.includes(topic));
    const results = await Promise.allSettled(relevantFeeds.map((feed) => this.fetchSingleFeed(feed)));

    const articles: RawArticle[] = [];
    for (const res of results) {
      if (res.status === 'fulfilled') {
        articles.push(...res.value);
      }
    }
    return articles;
  }

  private async fetchSingleFeed(feed: RssFeedSource): Promise<RawArticle[]> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    try {
      const response = await fetch(feed.url, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Briefline/1.0 (MBA News Briefing Reader)',
          Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from ${feed.publisher}`);
      }

      const xml = await response.text();
      const parsed = parser.parse(xml);
      const rawItems = parsed?.rss?.channel?.item;
      const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];

      return items
        .slice(0, 15)
        .map((item: Record<string, unknown>, idx: number): RawArticle | null => {
          const title = cleanFeedText(typeof item.title === 'string' ? item.title : '');
          const link = typeof item.link === 'string' ? item.link.trim() : '';
          if (!title || !link) return null;

          const description = cleanFeedText(typeof item.description === 'string' ? item.description : '');
          const publishedAt = normalizeDate(item.pubDate);
          const topics = inferTopics(`${title} ${description}`, feed.topics);

          const rawCategories = Array.isArray(item.category)
            ? item.category
            : item.category
              ? [item.category]
              : [];
          const tags = [
            feed.defaultTag,
            ...rawCategories
              .map((c) => (typeof c === 'string' ? c.trim() : ''))
              .filter((c) => c.length > 0 && c.length < 28),
          ].slice(0, 3);

          return {
            id: `${feed.publisher.toLowerCase().replace(/\s+/g, '-')}-${idx}-${Buffer.from(link).toString('base64url').slice(0, 12)}`,
            title,
            url: link,
            publisher: feed.publisher,
            publishedAt,
            description: description || undefined,
            topics,
            tags: Array.from(new Set(tags)),
            explicitBreaking: hasExplicitBreakingSignal(title, item.category),
          };
        })
        .filter((item): item is RawArticle => item !== null);
    } finally {
      clearTimeout(timeout);
    }
  }
}
