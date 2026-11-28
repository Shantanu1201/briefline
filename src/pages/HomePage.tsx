import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Cpu,
  Globe,
  Landmark,
  MapPin,
  Megaphone,
  Rocket,
  Trophy,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { TOPICS } from '../../shared/topics.js';
import type { TopicId } from '../../shared/types.js';

interface HomePageProps {
  onSelectTopic: (topic: TopicId) => void;
}

type DeskGroup = 'all' | 'core' | 'growth' | 'regions';

const CORE_DESKS = new Set<TopicId>([
  'finance-markets',
  'business-strategy',
  'economy-policy',
]);

const GROWTH_DESKS = new Set<TopicId>([
  'technology',
  'marketing-brands',
  'startups-entrepreneurship',
  'leadership-people',
]);

const REGION_DESKS = new Set<TopicId>(['india', 'international']);

const TOPIC_ICONS: Record<TopicId, typeof Landmark> = {
  'finance-markets': BarChart3,
  'business-strategy': Briefcase,
  'economy-policy': Landmark,
  technology: Cpu,
  'marketing-brands': Megaphone,
  'startups-entrepreneurship': Rocket,
  sports: Trophy,
  'leadership-people': Users,
  india: MapPin,
  international: Globe,
};

export function HomePage({ onSelectTopic }: HomePageProps) {
  const [deskGroup, setDeskGroup] = useState<DeskGroup>('all');

  const visibleTopics = TOPICS.filter((topic) => {
    if (deskGroup === 'core') return CORE_DESKS.has(topic.id);
    if (deskGroup === 'growth') return GROWTH_DESKS.has(topic.id);
    if (deskGroup === 'regions') return REGION_DESKS.has(topic.id);
    return true;
  });

  return (
    <main className="home-container">
      <section className="home-hero">
        <div className="home-kicker-row">
          <p className="home-kicker">Daily Business Briefing</p>
          <span className="edition-pill">Live Edition</span>
        </div>

        <h1 className="home-heading">
          Know what matters before the conversation starts.
        </h1>

        <p className="home-lead">
          A calm, structured news briefing for MBA students preparing for
          interviews, case discussions, and commercial conversations. Select a
          desk below to scan the most relevant stories across Indian and global
          business publishers.
        </p>

        <div className="synthesis-banner">
          <BookOpen
            size={16}
            className="synthesis-icon"
            aria-hidden="true"
          />
          <span>
            Curated synthesis · Cross-referenced across live official publisher
            feeds
          </span>
        </div>
      </section>

      <section aria-labelledby="topics-heading">
        <div className="section-label-row">
          <h2 id="topics-heading" className="section-label">
            Choose a topic
          </h2>
          <span className="section-count">{visibleTopics.length} Desks</span>
        </div>

        <div
          className="desk-filter-row"
          role="group"
          aria-label="Filter topic desks"
        >
          <button
            type="button"
            className="desk-pill"
            aria-pressed={deskGroup === 'all'}
            onClick={() => setDeskGroup('all')}
          >
            All 10 Desks
          </button>
          <button
            type="button"
            className="desk-pill"
            aria-pressed={deskGroup === 'core'}
            onClick={() => setDeskGroup('core')}
          >
            Markets &amp; Policy
          </button>
          <button
            type="button"
            className="desk-pill"
            aria-pressed={deskGroup === 'growth'}
            onClick={() => setDeskGroup('growth')}
          >
            Strategy, Tech &amp; Talent
          </button>
          <button
            type="button"
            className="desk-pill"
            aria-pressed={deskGroup === 'regions'}
            onClick={() => setDeskGroup('regions')}
          >
            India &amp; International
          </button>
        </div>

        <div className="topic-grid">
          {visibleTopics.map((topic) => {
            const Icon = TOPIC_ICONS[topic.id];
            return (
              <button
                key={topic.id}
                type="button"
                className="topic-card"
                onClick={() => onSelectTopic(topic.id)}
              >
                <div>
                  <div className="topic-card-top">
                    <span className="topic-code">{topic.sectionCode}</span>
                    <span className="topic-top-right">
                      <span className="topic-cue-pill">{topic.cue}</span>
                      <Icon
                        size={17}
                        strokeWidth={1.75}
                        className="topic-cue-icon"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 className="topic-title">{topic.name}</h3>
                  <p className="topic-desc">{topic.description}</p>
                </div>

                <div className="topic-card-footer">
                  <span>Open desk</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="editorial-footer-card" aria-label="Editorial note">
        <div className="editorial-footer-icon" aria-hidden="true">
          <BookOpen size={18} />
        </div>
        <h2 className="editorial-footer-quote">
          Brevity is executive courtesy.
        </h2>
        <p className="editorial-footer-sub">
          Stories are ranked by business impact, policy relevance, strategic
          significance, and recency — with direct links to the original
          reporting.
        </p>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => onSelectTopic('finance-markets')}
        >
          Start with Finance &amp; Markets
        </button>
      </section>
    </main>
  );
}
