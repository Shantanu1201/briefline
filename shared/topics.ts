import type { TopicDefinition, TopicId } from './types.js';

export const TOPICS: TopicDefinition[] = [
  {
    id: 'finance-markets',
    sectionCode: '01',
    name: 'Finance & Markets',
    description: 'Equities, RBI liquidity, banking, bond yields, FII flows, and corporate earnings.',
    cue: 'Markets & Capital',
    keywords: [
      'sensex', 'nifty', 'rbi', 'sebi', 'ipo', 'bank', 'banking', 'credit', 'yield',
      'bond', 'rupee', 'forex', 'fii', 'dii', 'mutual fund', 'earnings', 'quarter',
      'ebitda', 'margin', 'valuation', 'stock', 'equity', 'shares', 'lender', 'nbfc',
      'fintech', 'upi', 'insurance', 'capital markets', 'dividend', 'buyback'
    ],
  },
  {
    id: 'business-strategy',
    sectionCode: '02',
    name: 'Business & Strategy',
    description: 'M&A, competitive moats, restructuring, supply chains, and industry shifts.',
    cue: 'Corporate Moves',
    keywords: [
      'merger', 'acquisition', 'm&a', 'stake', 'joint venture', 'jv', 'restructuring',
      'demerger', 'expansion', 'capex', 'supply chain', 'market share', 'consolidation',
      'tata', 'reliance', 'adani', 'mahindra', 'birla', 'itc', 'hul', 'l&t', 'conglomerate',
      'manufacturing', 'ev', 'automotive', 'telecom', 'aviation', 'retail', 'pharma', 'steel'
    ],
  },
  {
    id: 'economy-policy',
    sectionCode: '03',
    name: 'Economy & Policy',
    description: 'GDP, inflation, fiscal policy, trade agreements, tariffs, and regulation.',
    cue: 'Macro & Regulation',
    keywords: [
      'gdp', 'inflation', 'cpi', 'wpi', 'fiscal', 'budget', 'gst', 'tax', 'tariff',
      'trade', 'export', 'import', 'fta', 'monsoon', 'unemployment', 'manufacturing pmi',
      'services pmi', 'ministry', 'parliament', 'policy', 'regulation', 'cci', 'antitrust',
      'subsidy', 'pli', 'infrastructure', 'oil', 'crude', 'macro'
    ],
  },
  {
    id: 'technology',
    sectionCode: '04',
    name: 'Technology',
    description: 'Enterprise AI, cloud infrastructure, semiconductors, cybersecurity, and IT services.',
    cue: 'Tech & Systems',
    keywords: [
      'ai', 'artificial intelligence', 'semiconductor', 'chip', 'cloud', 'saas', 'cyber',
      'data center', 'tcs', 'infosys', 'wipro', 'hcl', 'tech mahindra', 'software',
      'digital', '5g', 'telecom tech', 'deep tech', 'automation', 'llm', 'gpu', 'apple',
      'google', 'microsoft', 'nvidia', 'meta', 'dpdp', 'privacy'
    ],
  },
  {
    id: 'marketing-brands',
    sectionCode: '05',
    name: 'Marketing & Brands',
    description: 'Consumer behavior, D2C, pricing power, retail distribution, and brand positioning.',
    cue: 'Consumers & Brands',
    keywords: [
      'brand', 'marketing', 'consumer', 'fmcg', 'd2c', 'advertising', 'campaign',
      'retail', 'e-commerce', 'quick commerce', 'pricing', 'premiumisation', 'loyalty',
      'distribution', 'festive demand', 'rural demand', 'urban demand', 'sponsorship',
      'ipl', 'media', 'ott', 'creator'
    ],
  },
  {
    id: 'startups-entrepreneurship',
    sectionCode: '06',
    name: 'Startups & Entrepreneurship',
    description: 'Venture funding, unit economics, founder pivots, unicorns, and startup IPOs.',
    cue: 'Venture & Founders',
    keywords: [
      'startup', 'venture', 'vc', 'funding', 'series a', 'series b', 'seed', 'unicorn',
      'founder', 'burn', 'unit economics', 'profitability', 'esop', 'zepto', 'blinkit',
      'swiggy', 'zomato', 'flipkart', 'ola', 'razorpay', 'byju', 'paytm', 'accelerator',
      'angel', 'ipo-bound', 'quick-commerce'
    ],
  },
  {
    id: 'sports',
    sectionCode: '07',
    name: 'Sports',
    description: 'Sports business, media rights, league economics, sponsorships, and major tournaments.',
    cue: 'Sports & Business',
    keywords: [
      'cricket', 'ipl', 'bcci', 'olympics', 'football', 'chess', 'badminton', 'tennis',
      'media rights', 'broadcast', 'franchise', 'auction', 'sponsor', 'athletics',
      'fifa', 'icc', 'tournament', 'championship', 'league', 'world cup'
    ],
  },
  {
    id: 'leadership-people',
    sectionCode: '08',
    name: 'Leadership & People',
    description: 'CEO transitions, board governance, talent strategy, culture, and executive pay.',
    cue: 'Governance & Talent',
    keywords: [
      'ceo', 'cfo', 'coo', 'chairman', 'board', 'governance', 'succession', 'resigns',
      'appointed', 'leadership', 'talent', 'hiring', 'layoff', 'attrition', 'gcc',
      'workforce', 'hybrid work', 'union', 'labour', 'culture', 'campus', 'mba', 'iim',
      'placement', 'executive'
    ],
  },
  {
    id: 'india',
    sectionCode: '09',
    name: 'India',
    description: 'Indian markets, RBI policy, domestic conglomerates, startups, and regulatory shifts.',
    cue: 'India Desk',
    keywords: [
      'india', 'indian', 'rbi', 'sebi', 'nifty', 'sensex', 'rupee', 'gst', 'pli',
      'mumbai', 'delhi', 'bengaluru', 'hyderabad', 'tata', 'reliance', 'adani', 'upi'
    ],
  },
  {
    id: 'international',
    sectionCode: '10',
    name: 'International',
    description: 'Global central banks, US/EU/Asia markets, trade tariffs, geopolitics, and multinationals.',
    cue: 'Global Desk',
    keywords: [
      'fed', 'federal reserve', 'ecb', 'wall street', 'nasdaq', 's&p', 'china', 'europe',
      'us ', 'u.s.', 'uk ', 'tariff', 'geopolitics', 'imf', 'world bank', 'opec', 'global',
      'semiconductor', 'trade war', 'dollar', 'treasury'
    ],
  },
];

export const TOPIC_MAP: Record<TopicId, TopicDefinition> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
) as Record<TopicId, TopicDefinition>;

export function isValidTopicId(value: string | undefined | null): value is TopicId {
  return Boolean(value && value in TOPIC_MAP);
}
