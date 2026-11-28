import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Cpu,
  Landmark,
  Megaphone,
  Rocket,
  Trophy,
  Users,
} from 'lucide-react';
import { TOPICS } from '../../shared/topics.js';
import type { TopicId } from '../../shared/types.js';

interface HomePageProps {
  onSelectTopic: (topic: TopicId) => void;
}

const TOPIC_ICONS: Record<TopicId, typeof Landmark> = {
  'finance-markets': BarChart3,
  'business-strategy': Briefcase,
  'economy-policy': Landmark,
  technology: Cpu,
  'marketing-brands': Megaphone,
  'startups-entrepreneurship': Rocket,
  sports: Trophy,
  'leadership-people': Users,
};

export function HomePage({ onSelectTopic }: HomePageProps) {
  return (
    <main className="home-container">
      <section className="home-hero">
        <p className="home-kicker">Daily Business Briefing</p>
        <h1 className="home-heading">
          Know what matters before the conversation starts.
        </h1>
        <p className="home-lead">
          A calm, structured news briefing for MBA students preparing for
          interviews, case discussions, and commercial conversations. Select a
          desk below to scan the most relevant stories from The Economic Times,
          Mint, and The Times of India.
        </p>
      </section>

      <section aria-labelledby="topics-heading">
        <div className="section-label-row">
          <h2 id="topics-heading" className="section-label">
            Choose a topic
          </h2>
          <span className="section-label">8 Desks</span>
        </div>

        <div className="topic-grid">
          {TOPICS.map((topic) => {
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
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      className="topic-cue-icon"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="topic-title">{topic.name}</h3>
                  <p className="topic-desc">{topic.description}</p>
                </div>

                <div className="topic-card-footer">
                  <span>{topic.cue}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
