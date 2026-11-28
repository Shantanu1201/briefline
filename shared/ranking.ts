import type { ArticleCluster } from './deduplication.js';
import type { RawArticle, TopicId } from './types.js';

const NON_MBA_NOISE_PATTERN =
  /\b(horoscope|astrology|zodiac|bigg boss|bollywood|celebrity|box office|trailer|web series|murder|homicide|rape|sexual assault|kidnap|robbery|theft|burglary|road accident|car crash|bus accident|drowned|suicide|weather forecast|rain alert|heatwave|traffic jam|viral video|meme)\b/i;

const MBA_SIGNAL_PATTERN =
  /\b(market|markets|stock|stocks|sensex|nifty|rbi|fed|ecb|sebi|ipo|bank|banking|credit|loan|yield|bond|rupee|dollar|inflation|cpi|gdp|economy|economic|fiscal|budget|gst|tax|tariff|trade|export|import|policy|regulation|regulatory|cci|antitrust|merger|acquisition|acquire|m&a|demerger|stake|buyout|joint venture|valuation|earnings|quarter|profit|revenue|ebitda|margin|capex|supply chain|investment|investor|fii|dii|fund|funding|vc|venture|startup|unicorn|founder|ceo|cfo|board|governance|layoff|hiring|workforce|enterprise|ai|semiconductor|cloud|saas|fintech|fmcg|retail|d2c|pricing|brand|consumer|oil|crude|opec|energy|telecom|aviation|automotive|ev|pharma|steel|manufacturing|pli|infrastructure|company|companies|corporate|industry|sector|business)\b/i;

const SPORTS_BUSINESS_PATTERN =
  /\b(ipl|bcci|media rights|broadcast|sponsor|sponsorship|franchise|auction|valuation|revenue|league|olympics|icc|fifa|world cup|cricket|tennis|badminton|chess|formula 1|f1)\b/i;

/**
 * Filters out general-news noise (crime, gossip, horoscopes, local incidents)
 * so MBA students only see commercially, economically, or strategically relevant news.
 */
export function isMbaRelevant(article: RawArticle, targetTopic: TopicId): boolean {
  const text = `${article.title} ${article.description ?? ''}`;
  const hasMbaSignal = MBA_SIGNAL_PATTERN.test(text);

  if (NON_MBA_NOISE_PATTERN.test(text) && !hasMbaSignal) {
    return false;
  }

  if (targetTopic === 'sports') {
    return SPORTS_BUSINESS_PATTERN.test(text) || hasMbaSignal;
  }

  return hasMbaSignal;
}

interface SignalRule {
  pattern: RegExp;
  weight: number;
  reason: string;
  whyItMatters: string;
}

const IMPACT_RULES: SignalRule[] = [
  {
    pattern: /\b(rbi|reserve bank|repo rate|mpc|monetary policy|liquidity|inflation|cpi|gdp)\b/i,
    weight: 28,
    reason: 'High interview relevance: macro-monetary signal affecting credit, valuations, and demand.',
    whyItMatters: 'Shifts borrowing costs, capital flows, and sector-wide earnings expectations across India.',
  },
  {
    pattern: /\b(sebi|cci|antitrust|regulation|regulatory|policy|ministry|budget|gst|tariff|fta|pli)\b/i,
    weight: 25,
    reason: 'High interview relevance: major policy or regulatory shift affecting sector economics.',
    whyItMatters: 'Changes compliance costs, competitive rules, or fiscal incentives for operating companies.',
  },
  {
    pattern: /\b(merger|acquisition|acquire|m&a|demerger|stake|buyout|joint venture|ipo|listing)\b/i,
    weight: 24,
    reason: 'High strategic relevance: M&A, restructuring, or capital-market milestone.',
    whyItMatters: 'Reshapes industry consolidation, balance sheets, and competitive positioning.',
  },
  {
    pattern: /\b(ceo|cfo|chairman|board|succession|resigns|appointed|governance|layoff)\b/i,
    weight: 20,
    reason: 'Notable leadership or governance development often discussed in case interviews.',
    whyItMatters: 'Signals strategic direction, execution accountability, or organizational restructuring.',
  },
  {
    pattern: /\b(ai|semiconductor|cloud|capex|supply chain|ev|quick commerce|pricing|margin|ebitda)\b/i,
    weight: 18,
    reason: 'Strong business-model relevance: unit economics, technology shift, or capital allocation.',
    whyItMatters: 'Illustrates how firms defend margins, deploy capital, and adapt to structural shifts.',
  },
  {
    pattern: /\b(earnings|q1|q2|q3|q4|profit|revenue|guidance|fii|sensex|nifty|rupee)\b/i,
    weight: 15,
    reason: 'Current market and corporate performance indicator.',
    whyItMatters: 'Provides concrete numbers for market sentiment and sector-level benchmarking.',
  },
];

export interface RankingAssessment {
  score: number;
  rankingReason: string;
  whyItMatters: string;
  isBreaking: boolean;
  isTrending: boolean;
}

export function assessArticleCluster(
  cluster: ArticleCluster,
  targetTopic: TopicId,
  nowMs: number = Date.now()
): RankingAssessment {
  const { primary, distinctPublishers } = cluster;
  const text = `${primary.title} ${primary.description ?? ''}`;

  let score = 20; // Base score
  let bestRule: SignalRule | undefined;

  for (const rule of IMPACT_RULES) {
    if (rule.pattern.test(text)) {
      score += rule.weight;
      if (!bestRule || rule.weight > bestRule.weight) {
        bestRule = rule;
      }
    }
  }

  // Topic alignment bonus
  if (cluster.allTopics.has(targetTopic)) {
    score += 12;
  }

  // Multi-publisher coverage signal (real signal for Trending)
  const isTrending = distinctPublishers >= 2;
  if (isTrending) {
    score += Math.min(18, distinctPublishers * 6);
  }

  // Explicit breaking signal from trusted source metadata only
  const isBreaking = Boolean(primary.explicitBreaking);
  if (isBreaking) {
    score += 14;
  }

  // Recency decay (up to +20 points for stories within the last 6 hours)
  const publishedMs = new Date(primary.publishedAt).getTime();
  const ageHours = Number.isFinite(publishedMs) ? Math.max(0, (nowMs - publishedMs) / (1000 * 60 * 60)) : 48;
  const recencyBonus = Math.max(0, Math.round(20 - ageHours * 0.45));
  score += recencyBonus;

  const rankingReason = bestRule
    ? bestRule.reason
    : isTrending
      ? `Covered by ${distinctPublishers} publishers, indicating broad business interest.`
      : 'Relevant sector update for general commercial awareness.';

  const whyItMatters = bestRule
    ? bestRule.whyItMatters
    : `Helps track current developments in ${primary.publisher}'s coverage for business conversations.`;

  return {
    score,
    rankingReason,
    whyItMatters,
    isBreaking,
    isTrending,
  };
}
