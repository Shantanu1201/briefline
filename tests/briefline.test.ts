import { describe, expect, it } from 'vitest';
import { ConnectivityError, NewsService } from '../server/services/newsService.js';
import { buildStoryBrief } from '../shared/briefing.js';
import { clusterArticles } from '../shared/deduplication.js';
import { processArticlesToStories } from '../shared/pipeline.js';
import { assessArticleCluster } from '../shared/ranking.js';
import type { RawArticle } from '../shared/types.js';

describe('Briefline ranking, deduplication, and briefing', () => {
  it('clusters similar headlines across publishers and marks Trending only for multi-publisher stories', () => {
    const articles: RawArticle[] = [
      {
        id: '1',
        title: 'RBI keeps repo rate steady amid sticky food inflation',
        url: 'https://economictimes.indiatimes.com/rbi-repo',
        publisher: 'The Economic Times',
        publishedAt: '2026-11-28T12:00:00Z',
        description:
          'The Reserve Bank of India monetary policy committee held rates steady while monitoring liquidity and inflation.',
        topics: ['finance-markets'],
        tags: ['RBI'],
      },
      {
        id: '2',
        title: 'RBI holds repo rate steady as food inflation stays sticky',
        url: 'https://www.livemint.com/rbi-repo',
        publisher: 'Mint',
        publishedAt: '2026-11-28T12:30:00Z',
        description: 'Mint coverage of the MPC decision.',
        topics: ['finance-markets'],
        tags: ['MPC'],
      },
      {
        id: '3',
        title: 'Regional bank opens two new branches in Pune',
        url: 'https://timesofindia.indiatimes.com/pune-bank',
        publisher: 'The Times of India',
        publishedAt: '2026-11-28T12:15:00Z',
        description: 'A regional lender expanded its branch footprint in western Maharashtra.',
        topics: ['finance-markets'],
        tags: ['Banking'],
      },
    ];

    const clusters = clusterArticles(articles);
    expect(clusters).toHaveLength(2);

    const rbiCluster = clusters.find((c) => c.primary.id === '1')!;
    expect(rbiCluster.distinctPublishers).toBe(2);
    expect(rbiCluster.related).toHaveLength(1);
    expect(rbiCluster.related[0].publisher).toBe('Mint');

    const rbiAssessment = assessArticleCluster(rbiCluster, 'finance-markets', new Date('2026-11-28T13:00:00Z').getTime());
    const branchCluster = clusters.find((c) => c.primary.id === '3')!;
    const branchAssessment = assessArticleCluster(branchCluster, 'finance-markets', new Date('2026-11-28T13:00:00Z').getTime());

    expect(rbiAssessment.isTrending).toBe(true);
    expect(rbiAssessment.isBreaking).toBe(false);
    expect(branchAssessment.isTrending).toBe(false);
    expect(rbiAssessment.score).toBeGreaterThan(branchAssessment.score);
  });

  it('flags insufficient source detail honestly when description is missing or minimal', () => {
    const thinArticle: RawArticle = {
      id: 'thin-1',
      title: 'BCCI reviews domestic match calendar',
      url: 'https://timesofindia.indiatimes.com/sports/cricket',
      publisher: 'The Times of India',
      publishedAt: '2026-11-28T10:00:00Z',
      description: 'Short stub.',
      topics: ['sports'],
      tags: ['Cricket'],
    };

    const brief = buildStoryBrief(thinArticle, 'Relevant to sports governance.', 1);
    expect(brief.hasSufficientContext).toBe(false);
    expect(brief.insufficientNote).toContain('More details');
  });

  it('orders stories by MBA relevance in processArticlesToStories', () => {
    const articles: RawArticle[] = [
      {
        id: 'low',
        title: 'Local company celebrates anniversary event',
        url: 'https://example.com/low',
        publisher: 'The Times of India',
        publishedAt: '2026-11-28T12:00:00Z',
        description: 'Employees gathered for an annual celebration in Mumbai.',
        topics: ['business-strategy'],
        tags: ['Corporate'],
      },
      {
        id: 'high',
        title: 'Major telecom acquisition cleared by CCI after spectrum review',
        url: 'https://example.com/high',
        publisher: 'The Economic Times',
        publishedAt: '2026-11-28T11:00:00Z',
        description: 'The Competition Commission of India approved the merger subject to spectrum caps and tariff commitments.',
        topics: ['business-strategy'],
        tags: ['M&A', 'CCI'],
        explicitBreaking: true,
      },
    ];

    const stories = processArticlesToStories(articles, 'business-strategy');
    expect(stories[0].id).toBe('high');
    expect(stories[0].isBreaking).toBe(true);
    expect(stories[1].isBreaking).toBe(false);
  });

  it('throws ConnectivityError when no live articles can be fetched', async () => {
    const offlineService = new NewsService([]);
    await expect(offlineService.getFeed('finance-markets')).rejects.toThrow(
      ConnectivityError
    );
  });

  it('filters out non-MBA general noise such as horoscopes or local crime', () => {
    const articles: RawArticle[] = [
      {
        id: 'noise-1',
        title: 'Daily horoscope today: what your zodiac sign predicts',
        url: 'https://example.com/horoscope',
        publisher: 'The Times of India',
        publishedAt: '2026-11-28T10:00:00Z',
        description: 'Astrology forecast for Aries and Taurus.',
        topics: ['india'],
        tags: ['Lifestyle'],
      },
      {
        id: 'mba-1',
        title: 'RBI tightens unsecured retail lending norms for banks and NBFCs',
        url: 'https://example.com/rbi',
        publisher: 'Mint',
        publishedAt: '2026-11-28T11:00:00Z',
        description: 'Risk weights raised by 25 percentage points on consumer credit.',
        topics: ['finance-markets', 'india'],
        tags: ['RBI'],
      },
    ];

    const stories = processArticlesToStories(articles, 'india');
    expect(stories).toHaveLength(1);
    expect(stories[0].id).toBe('mba-1');
    expect(stories[0].region).toBe('india');
  });
});
