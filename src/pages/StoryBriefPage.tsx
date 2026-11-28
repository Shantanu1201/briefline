import { ArrowLeft, ExternalLink } from 'lucide-react';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { StoryItem, TopicId } from '../../shared/types.js';
import { formatPublishedDateTime } from '../utils/dateFormat.js';

interface StoryBriefPageProps {
  story: StoryItem;
  fromTopic: TopicId;
  onBackToFeed: () => void;
}

export function StoryBriefPage({
  story,
  fromTopic,
  onBackToFeed,
}: StoryBriefPageProps) {
  const backTopicName = TOPIC_MAP[fromTopic]?.name ?? 'Feed';
  const topicLabels = story.topics
    .map((id) => TOPIC_MAP[id]?.name)
    .filter(Boolean);

  return (
    <main className="brief-container">
      <div className="brief-back-row">
        <button
          type="button"
          className="text-link-btn"
          onClick={onBackToFeed}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to {backTopicName}
        </button>

        {story.isDemo && (
          <span className="status-pill status-pill--demo">
            Sample story (Demo data)
          </span>
        )}
      </div>

      <article className="brief-article">
        <div className="story-meta-row">
          {story.isBreaking && (
            <span className="badge badge--breaking">Breaking</span>
          )}
          {story.isTrending && (
            <span className="badge badge--trending">
              Trending · {story.relatedCoverage.length + 1} sources
            </span>
          )}
          {topicLabels.map((label) => (
            <span key={label} className="tag-chip">
              {label}
            </span>
          ))}
        </div>

        <h1 className="brief-headline">{story.headline}</h1>

        <div className="brief-meta">
          <span className="story-publisher">{story.publisher}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={story.publishedAt}>
            {formatPublishedDateTime(story.publishedAt)}
          </time>
          {story.tags.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{story.tags.join(', ')}</span>
            </>
          )}
        </div>

        {story.brief.hasSufficientContext ? (
          <>
            <section className="brief-section" aria-labelledby="what-happened-heading">
              <h2 id="what-happened-heading" className="brief-section-title">
                The Brief — What Happened
              </h2>
              {story.brief.paragraphs.map((para, idx) => (
                <p key={idx} className="brief-paragraph">
                  {para}
                </p>
              ))}
              {story.brief.bullets.length > 0 && (
                <ul className="brief-bullets">
                  {story.brief.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>

            <section className="brief-callout" aria-labelledby="why-matters-heading">
              <h2 id="why-matters-heading" className="brief-section-title">
                Why It Matters for Business &amp; Interviews
              </h2>
              <p>{story.brief.whyItMatters}</p>
            </section>

            {story.brief.whatMayHappenNext && (
              <section className="brief-section" aria-labelledby="what-next-heading">
                <h2 id="what-next-heading" className="brief-section-title">
                  What to Watch Next
                </h2>
                <p className="brief-paragraph">{story.brief.whatMayHappenNext}</p>
              </section>
            )}
          </>
        ) : (
          <>
            <div className="brief-insufficient" role="note">
              <h2 className="brief-section-title">Limited Source Detail</h2>
              <p style={{ margin: 0 }}>{story.brief.insufficientNote}</p>
            </div>

            {story.whyItMatters && (
              <section className="brief-callout" aria-labelledby="why-matters-limited">
                <h2 id="why-matters-limited" className="brief-section-title">
                  Context Note
                </h2>
                <p>{story.whyItMatters}</p>
              </section>
            )}
          </>
        )}

        <div className="brief-actions">
          <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            {story.rankingReason}
          </span>

          <a
            href={story.url}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta"
          >
            More details
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>

        {story.relatedCoverage.length > 0 && (
          <section className="related-coverage" aria-labelledby="related-heading">
            <h2 id="related-heading" className="brief-section-title">
              Also Covered By
            </h2>
            <ul className="related-list">
              {story.relatedCoverage.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="related-link"
                  >
                    <strong>{item.publisher}:</strong>
                    <span>{item.title}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
