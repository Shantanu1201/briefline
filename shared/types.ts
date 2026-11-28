export type TopicId =
  | 'finance-markets'
  | 'business-strategy'
  | 'economy-policy'
  | 'technology'
  | 'marketing-brands'
  | 'startups-entrepreneurship'
  | 'sports'
  | 'leadership-people';

export interface TopicDefinition {
  id: TopicId;
  sectionCode: string;
  name: string;
  description: string;
  cue: string;
  keywords: string[];
}

export interface RawArticle {
  id: string;
  title: string;
  url: string;
  publisher: string;
  publishedAt: string; // ISO 8601 timestamp
  description?: string;
  topics: TopicId[];
  tags: string[];
  explicitBreaking?: boolean;
  /** Optional curated editorial brief fields (only used in demo/curated datasets) */
  curatedBrief?: {
    whatHappened: string[];
    whyItMatters: string;
    whatToWatch: string;
  };
  isDemo?: boolean;
}

export interface RelatedCoverage {
  publisher: string;
  title: string;
  url: string;
  publishedAt: string;
}

export interface StoryBrief {
  hasSufficientContext: boolean;
  paragraphs: string[];
  bullets: string[];
  whyItMatters: string;
  whatMayHappenNext?: string;
  insufficientNote?: string;
}

export interface StoryItem {
  id: string;
  headline: string;
  publisher: string;
  publishedAt: string;
  url: string;
  summary: string;
  topics: TopicId[];
  tags: string[];
  isBreaking: boolean;
  isTrending: boolean;
  whyItMatters: string;
  rankingReason: string;
  relevanceScore: number;
  relatedCoverage: RelatedCoverage[];
  brief: StoryBrief;
  isDemo: boolean;
}

export interface FeedResponse {
  topic: TopicId;
  stories: StoryItem[];
  mode: 'live' | 'demo';
  providersActive: string[];
  fetchedAt: string;
  notice?: string;
}
