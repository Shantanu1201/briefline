import type { RawArticle } from './types.js';

/**
 * Realistic sample dataset used ONLY when live feeds are disabled or unreachable.
 * Always surfaced with a clear "Demo data" indicator in the UI.
 */
export const DEMO_ARTICLES: RawArticle[] = [
  // 01. Finance & Markets
  {
    id: 'demo-fin-1-et',
    title: 'RBI signals cautious stance on liquidity as core inflation stays sticky',
    url: 'https://economictimes.indiatimes.com/markets',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T16:45:00+05:30',
    description:
      'Reserve Bank of India officials indicated that durable liquidity management will remain calibrated while food and services inflation remain under close watch ahead of the next MPC review.',
    topics: ['finance-markets', 'economy-policy'],
    tags: ['RBI', 'Liquidity', 'Rates'],
    explicitBreaking: true,
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Central bank commentary pointed toward a measured approach to banking-system liquidity rather than rapid easing.',
        'Sticky components in services and select food categories continue to limit immediate room for aggressive rate cuts.',
        'Short-end government bond yields edged higher as money-market desks repriced near-term liquidity expectations.',
      ],
      whyItMatters:
        'Banking net interest margins (NIMs), NBFC borrowing costs, and equity valuation multiples all hinge on how fast domestic liquidity normalizes.',
      whatToWatch:
        'Watch upcoming MPC minutes, overnight call-money rates, and credit-deposit ratio commentary from large private banks.',
    },
  },
  {
    id: 'demo-fin-1-mint',
    title: 'RBI maintains calibrated liquidity posture amid sticky inflation prints',
    url: 'https://www.livemint.com/market',
    publisher: 'Mint',
    publishedAt: '2026-11-28T17:10:00+05:30',
    description:
      'Bond traders trimmed near-term easing bets after central bank commentary emphasized inflation durability and orderly credit growth.',
    topics: ['finance-markets', 'economy-policy'],
    tags: ['Bonds', 'Monetary Policy'],
    isDemo: true,
  },
  {
    id: 'demo-fin-2',
    title: 'SEBI tightens disclosure norms for mid-cap and SME public issue proceeds',
    url: 'https://www.livemint.com/market/ipo',
    publisher: 'Mint',
    publishedAt: '2026-11-28T13:20:00+05:30',
    description:
      'Market regulator SEBI proposed stricter milestone tracking and monitoring-agency disclosures for capital raised in mid-sized and SME IPOs.',
    topics: ['finance-markets', 'business-strategy'],
    tags: ['SEBI', 'IPO', 'Governance'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'SEBI outlined tighter post-listing tracking of how proceeds from smaller public issues are deployed against stated objects.',
        'Merchant bankers and monitoring agencies face clearer reporting timelines when capex or working-capital allocations shift.',
      ],
      whyItMatters:
        'Retail participation in Indian IPOs has surged; stronger post-listing accountability directly affects cost of capital and investor trust.',
      whatToWatch:
        'Track consultation feedback from investment banks and whether SME issue timelines lengthen next quarter.',
    },
  },
  {
    id: 'demo-fin-3',
    title: 'Private banks step up retail deposit mobilization as credit growth outpaces deposits',
    url: 'https://economictimes.indiatimes.com/industry/banking/finance',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-27T19:00:00+05:30',
    description:
      'Leading private lenders are raising term-deposit rates in select maturity buckets to narrow the credit-deposit gap without sacrificing asset quality.',
    topics: ['finance-markets'],
    tags: ['Banking', 'Credit Growth'],
    isDemo: true,
  },
  {
    id: 'demo-fin-4',
    title: 'FII flows turn selective toward domestic financials and capital goods',
    url: 'https://timesofindia.indiatimes.com/business/india-business',
    publisher: 'The Times of India',
    publishedAt: '2026-11-27T11:30:00+05:30',
    description:
      'Foreign institutional investors rotated out of richly valued export plays into domestic lenders and infrastructure-linked industrials.',
    topics: ['finance-markets'],
    tags: ['FII', 'Equities'],
    isDemo: true,
  },

  // 02. Business & Strategy
  {
    id: 'demo-biz-1-et',
    title: 'Tata Group accelerates semiconductor and electronics assembly capex in Gujarat and Assam',
    url: 'https://economictimes.indiatimes.com/industry',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T15:30:00+05:30',
    description:
      'The conglomerate detailed vendor onboarding and talent-training milestones for its OSAT and fabrication facilities as global OEMs diversify supply chains.',
    topics: ['business-strategy', 'technology'],
    tags: ['Capex', 'Semiconductors', 'Supply Chain'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Tata Electronics expanded supplier qualification and equipment timelines across its western and northeastern manufacturing sites.',
        'The push pairs domestic PLI incentives with long-term packaging contracts for automotive and consumer-electronics chips.',
      ],
      whyItMatters:
        'A classic capital-allocation and "China+1" supply-chain case: India is moving from final device assembly toward higher-value semiconductor packaging.',
      whatToWatch:
        'Monitor anchor customer announcements, yield ramp-up timelines, and ecosystem supplier co-location.',
    },
  },
  {
    id: 'demo-biz-1-toi',
    title: 'Tata Electronics steps up supplier onboarding for Gujarat and Assam chip plants',
    url: 'https://timesofindia.indiatimes.com/business',
    publisher: 'The Times of India',
    publishedAt: '2026-11-28T16:05:00+05:30',
    description:
      'Global chemical and precision-tooling partners are evaluating local hubs near the upcoming semiconductor facilities.',
    topics: ['business-strategy', 'technology'],
    tags: ['Manufacturing', 'PLI'],
    isDemo: true,
  },
  {
    id: 'demo-biz-2',
    title: 'Quick-commerce platforms pivot from dark-store landgrab to higher-margin categories',
    url: 'https://www.livemint.com/companies',
    publisher: 'Mint',
    publishedAt: '2026-11-28T10:15:00+05:30',
    description:
      'Leading 10-minute delivery players are adding electronics, beauty, and festive gifting SKUs to lift average order values and offset rider costs.',
    topics: ['business-strategy', 'marketing-brands', 'startups-entrepreneurship'],
    tags: ['Quick Commerce', 'Unit Economics'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Operators are expanding dark-store assortment beyond groceries into higher-margin general merchandise and personal care.',
        'Ad-monetization from FMCG and D2C brands now contributes a growing share of contribution margin.',
      ],
      whyItMatters:
        'Frequently asked in strategy and product interviews: how low-margin delivery networks unlock profitability through AOV expansion and retail media.',
      whatToWatch:
        'Watch take-rate trends, dark-store payback periods, and competitive response from horizontal e-commerce.',
    },
  },
  {
    id: 'demo-biz-3',
    title: 'Domestic steelmakers seek safeguard review as import volumes rise from East Asia',
    url: 'https://economictimes.indiatimes.com/industry/indl-goods/svs/steel',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-26T18:40:00+05:30',
    description:
      'Industry associations flagged margin compression from lower-priced flat steel imports even as domestic infrastructure demand stays firm.',
    topics: ['business-strategy', 'economy-policy'],
    tags: ['Steel', 'Trade'],
    isDemo: true,
  },

  // 03. Economy & Policy
  {
    id: 'demo-eco-1-mint',
    title: 'Government weighs targeted PLI extension for grid-scale battery storage and components',
    url: 'https://www.livemint.com/economy',
    publisher: 'Mint',
    publishedAt: '2026-11-28T14:00:00+05:30',
    description:
      'Inter-ministerial discussions are reviewing capital subsidies for stationary energy storage to support renewable integration and industrial decarbonization.',
    topics: ['economy-policy', 'business-strategy'],
    tags: ['PLI', 'Energy Transition'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Policy planners are evaluating performance-linked incentives specifically tuned for utility-scale battery storage.',
        'The proposal aims to reduce import dependence on cells and power-electronics components.',
      ],
      whyItMatters:
        'Grid storage is the bottleneck for India’s renewable targets; policy design here determines which industrial groups win long-term power contracts.',
      whatToWatch:
        'Look for cabinet note timing and local-value-addition thresholds in the draft scheme.',
    },
  },
  {
    id: 'demo-eco-2',
    title: 'GST Council panel examines rate rationalization on select insurance and consumer goods',
    url: 'https://economictimes.indiatimes.com/news/economy/policy',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T11:45:00+05:30',
    description:
      'A group of state finance ministers reviewed revenue impact estimates for simplifying tax slabs on term life and health insurance premiums.',
    topics: ['economy-policy', 'finance-markets'],
    tags: ['GST', 'Tax Policy'],
    isDemo: true,
  },
  {
    id: 'demo-eco-3',
    title: 'India services exports maintain momentum on global capability centre expansion',
    url: 'https://timesofindia.indiatimes.com/business/india-business',
    publisher: 'The Times of India',
    publishedAt: '2026-11-27T09:30:00+05:30',
    description:
      'Multinational GCCs in Bengaluru, Hyderabad, and Pune drove steady growth in high-value engineering and analytics exports.',
    topics: ['economy-policy', 'technology'],
    tags: ['Exports', 'GCCs'],
    isDemo: true,
  },

  // 04. Technology
  {
    id: 'demo-tech-1-et',
    title: 'Indian IT majors shift pricing models toward outcome-linked enterprise AI deployments',
    url: 'https://economictimes.indiatimes.com/tech/ites',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T16:15:00+05:30',
    description:
      'Tier-1 IT services firms report that enterprise clients are moving beyond pilot chatbots to workflow automation tied to measurable cost savings.',
    topics: ['technology', 'business-strategy'],
    tags: ['Enterprise AI', 'IT Services'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Large Indian IT vendors are bundling AI productivity gains into multi-year managed-services renewals rather than billing purely on headcount.',
        'Data-modernization and cloud-security pipelines remain the prerequisite spend before generative AI scales.',
      ],
      whyItMatters:
        'Tests the core business model of Indian IT: decoupling revenue growth from linear headcount additions.',
      whatToWatch:
        'Check total contract value (TCV) conversion and utilization rates in upcoming quarterly results.',
    },
  },
  {
    id: 'demo-tech-1-mint',
    title: 'IT services firms retool deal structures around AI-driven productivity benchmarks',
    url: 'https://www.livemint.com/technology',
    publisher: 'Mint',
    publishedAt: '2026-11-28T16:50:00+05:30',
    description:
      'CIOs in North America and Europe are demanding shared-risk pricing in new application-modernization contracts.',
    topics: ['technology', 'business-strategy'],
    tags: ['AI', 'Outsourcing'],
    isDemo: true,
  },
  {
    id: 'demo-tech-2',
    title: 'Data centre capacity in Mumbai and Chennai draws fresh sovereign and PE capital',
    url: 'https://timesofindia.indiatimes.com/technology',
    publisher: 'The Times of India',
    publishedAt: '2026-11-27T14:20:00+05:30',
    description:
      'Hyperscale cloud demand and data-localization rules are accelerating power-backed land acquisitions for AI-ready data centres.',
    topics: ['technology', 'finance-markets'],
    tags: ['Data Centres', 'Infrastructure'],
    isDemo: true,
  },

  // 05. Marketing & Brands
  {
    id: 'demo-mkt-1',
    title: 'FMCG majors lean on smaller pack sizes and regional flavours to revive urban-rural volume',
    url: 'https://economictimes.indiatimes.com/industry/services/advertising',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T12:30:00+05:30',
    description:
      'Consumer-goods companies are balancing price-pack architecture in response to cautious middle-income discretionary spending.',
    topics: ['marketing-brands', 'business-strategy'],
    tags: ['FMCG', 'Pricing Strategy'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Leading packaged-goods firms introduced bridge price packs between ₹10 and ₹50 while reserving premium SKUs for modern trade and quick commerce.',
        'Regionalized product variants are outperforming one-size-fits-all national launches in Tier-2 markets.',
      ],
      whyItMatters:
        'A textbook marketing-mix case on protecting volume share without triggering permanent brand dilution.',
      whatToWatch:
        'Compare volume growth vs. price-led revenue growth across Q3 FMCG commentary.',
    },
  },
  {
    id: 'demo-mkt-2',
    title: 'D2C beauty and personal care brands expand offline general-trade presence to cut CAC',
    url: 'https://www.livemint.com/companies',
    publisher: 'Mint',
    publishedAt: '2026-11-27T15:10:00+05:30',
    description:
      'Rising digital customer-acquisition costs are pushing digital-first brands into exclusive retail kiosks and multi-brand outlets.',
    topics: ['marketing-brands', 'startups-entrepreneurship'],
    tags: ['D2C', 'Omnichannel', 'CAC'],
    isDemo: true,
  },
  {
    id: 'demo-mkt-3',
    title: 'Festive auto and appliance campaigns shift ad spend toward connected TV and regional creators',
    url: 'https://timesofindia.indiatimes.com/business',
    publisher: 'The Times of India',
    publishedAt: '2026-11-26T17:00:00+05:30',
    description:
      'Media planners report higher incremental reach from vernacular video formats compared with traditional metro print.',
    topics: ['marketing-brands'],
    tags: ['Media Spend', 'Advertising'],
    isDemo: true,
  },

  // 06. Startups & Entrepreneurship
  {
    id: 'demo-st-1-mint',
    title: 'Late-stage Indian startups prioritize EBITDA breakeven ahead of 2027 IPO window',
    url: 'https://www.livemint.com/companies/start-ups',
    publisher: 'Mint',
    publishedAt: '2026-11-28T13:50:00+05:30',
    description:
      'Founders and growth-equity investors are tightening governance, ESOP pools, and cash burn as domestic public markets reward profitable listings.',
    topics: ['startups-entrepreneurship', 'finance-markets'],
    tags: ['Startup IPO', 'Profitability'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Growth-stage startups in fintech, logistics, and SaaS are trimming non-core experiments to show two to four quarters of operating profitability.',
        'Domestic institutional investors remain the primary anchor demand for new-age listings.',
      ],
      whyItMatters:
        'Highlights the structural shift in Indian venture capital from growth-at-all-costs to public-market readiness.',
      whatToWatch:
        'Track DRHP filings and secondary-sale valuations relative to 2021 peak rounds.',
    },
  },
  {
    id: 'demo-st-1-et',
    title: 'Growth-stage startups trim burn and formalize boards for domestic IPO readiness',
    url: 'https://economictimes.indiatimes.com/tech/startups',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T14:25:00+05:30',
    description:
      'Independent directors and Big Four audits are becoming standard 18 months before targeted DRHP submissions.',
    topics: ['startups-entrepreneurship', 'leadership-people'],
    tags: ['Governance', 'Venture Capital'],
    isDemo: true,
  },
  {
    id: 'demo-st-2',
    title: 'Deep-tech and space-tech seed rounds gain traction among domestic institutional funds',
    url: 'https://economictimes.indiatimes.com/tech/startups',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-27T10:00:00+05:30',
    description:
      'Patient capital pools are backing robotics, defence components, and satellite-imaging startups with longer gestation cycles.',
    topics: ['startups-entrepreneurship', 'technology'],
    tags: ['Deep Tech', 'Seed Funding'],
    isDemo: true,
  },

  // 07. Sports
  {
    id: 'demo-sp-1',
    title: 'Broadcasters and streaming platforms reassess IPL and bilateral cricket ad-yield economics',
    url: 'https://www.livemint.com/sports',
    publisher: 'Mint',
    publishedAt: '2026-11-28T11:00:00+05:30',
    description:
      'With media-rights costs elevated, platforms are bundling connected-TV inventory and fantasy-free brand integrations to protect margins.',
    topics: ['sports', 'marketing-brands'],
    tags: ['Media Rights', 'IPL Economics'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Sports media buyers are scrutinizing cost-per-reach on digital streams versus linear television during marquee cricket windows.',
        'Platforms are packaging regional language feeds separately for mid-market advertisers.',
      ],
      whyItMatters:
        'Sports rights are the biggest customer-acquisition lever in Indian OTT; unit economics here shape media consolidation.',
      whatToWatch:
        'Watch sponsor retention in fintech, consumer tech, and automotive categories.',
    },
  },
  {
    id: 'demo-sp-2',
    title: 'Corporate backing for Olympic and non-cricket leagues rises ahead of multi-sport calendar',
    url: 'https://timesofindia.indiatimes.com/sports',
    publisher: 'The Times of India',
    publishedAt: '2026-11-27T16:20:00+05:30',
    description:
      'Conglomerate foundations and consumer brands are expanding grassroots academies in badminton, chess, and athletics.',
    topics: ['sports', 'marketing-brands'],
    tags: ['Sponsorship', 'Sports Business'],
    isDemo: true,
  },
  {
    id: 'demo-sp-3-thin',
    title: 'BCCI reviews domestic match-fee structure and scheduling calendar for upcoming season',
    url: 'https://timesofindia.indiatimes.com/sports/cricket',
    publisher: 'The Times of India',
    publishedAt: '2026-11-26T12:15:00+05:30',
    // Intentionally minimal description to demonstrate honest handling when source feed lacks detail
    description: 'BCCI calendar update.',
    topics: ['sports'],
    tags: ['Cricket', 'Governance'],
    isDemo: true,
  },

  // 08. Leadership & People
  {
    id: 'demo-ld-1-et',
    title: 'Boards tie executive variable pay more closely to ROIC and multi-year cash conversion',
    url: 'https://economictimes.indiatimes.com/news/company/corporate-trends',
    publisher: 'The Economic Times',
    publishedAt: '2026-11-28T12:00:00+05:30',
    description:
      'Nomination and remuneration committees at Nifty 100 firms are shifting CXO incentives from top-line growth toward capital efficiency and ESG milestones.',
    topics: ['leadership-people', 'business-strategy'],
    tags: ['Governance', 'Executive Pay'],
    isDemo: true,
    curatedBrief: {
      whatHappened: [
        'Large listed companies are increasing the weight of return on invested capital (ROIC) and free-cash-flow conversion in CEO scorecards.',
        'Long-term equity grants increasingly carry clawback clauses linked to compliance and risk controls.',
      ],
      whyItMatters:
        'Directly relevant to corporate governance and leadership interviews: how incentive design shapes capital allocation.',
      whatToWatch:
        'Review annual-report remuneration disclosures during upcoming AGM season.',
    },
  },
  {
    id: 'demo-ld-2',
    title: 'GCCs and consulting firms step up lateral hiring for AI-governance and supply-chain leads',
    url: 'https://www.livemint.com/companies/people',
    publisher: 'Mint',
    publishedAt: '2026-11-27T17:45:00+05:30',
    description:
      'Employers are prioritizing hybrid domain-plus-analytics profiles over generalist headcount expansion.',
    topics: ['leadership-people', 'technology'],
    tags: ['Talent', 'GCC Hiring'],
    isDemo: true,
  },
  {
    id: 'demo-ld-3',
    title: 'Campus hiring shifts toward product, analytics, and commercial-finance roles across B-schools',
    url: 'https://timesofindia.indiatimes.com/education',
    publisher: 'The Times of India',
    publishedAt: '2026-11-26T15:00:00+05:30',
    description:
      'Recruiters are emphasizing structured problem-solving, sector fluency, and AI-assisted productivity in final placement interviews.',
    topics: ['leadership-people'],
    tags: ['MBA Hiring', 'Talent Strategy'],
    isDemo: true,
  },
];
