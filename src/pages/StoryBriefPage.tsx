import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Check,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { StoryItem, TopicId } from '../../shared/types.js';
import { formatPublishedDateTime } from '../utils/dateFormat.js';

interface StoryBriefPageProps {
  story: StoryItem;
  fromTopic: TopicId;
  nextStory: StoryItem | null;
  isSaved: boolean;
  onToggleSave: (story: StoryItem) => void;
  onBackToFeed: () => void;
  onOpenNextStory: (story: StoryItem) => void;
}

export function StoryBriefPage({
  story,
  fromTopic,
  nextStory,
  isSaved,
  onToggleSave,
  onBackToFeed,
  onOpenNextStory,
}: StoryBriefPageProps) {
  const [copied, setCopied] = useState(false);
  const topicDef = TOPIC_MAP[fromTopic];
  const backTopicName = topicDef?.name ?? 'Feed';

  const corePoints = story.brief.hasSufficientContext
    ? [...story.brief.paragraphs, ...story.brief.bullets].filter(Boolean)
    : [];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: story.headline,
          text: story.whyItMatters,
          url: story.url,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(story.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="brief-container">
      <div className="brief-back-row">
        <button type="button" className="text-link-btn" onClick={onBackToFeed}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to {backTopicName}
        </button>

        {story.isBreaking && (
          <span className="badge badge--breaking">Breaking</span>
        )}
        {!story.isBreaking && story.isTrending && (
          <span className="badge badge--trending">
            Trending · {story.relatedCoverage.length + 1} sources
          </span>
        )}
      </div>

      <article>
        <div className="brief-header-block">
          {topicDef && (
            <div className="brief-desk-pill">
              <span>{topicDef.name}</span>
              <span aria-hidden="true">·</span>
              <span>{topicDef.sectionCode}</span>
            </div>
          )}

          <div className="brief-meta-line">
            <span className="story-publisher">{story.publisher}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={story.publishedAt}>
              {formatPublishedDateTime(story.publishedAt)}
            </time>
            {story.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{story.tags.join(' · ')}</span>
              </>
            )}
          </div>

          {story.relatedCoverage.length > 0 && (
            <div className="brief-crossref-bar">
              <span>
                Cross-referenced: {story.publisher} &amp;{' '}
                {story.relatedCoverage.map((r) => r.publisher).join(', ')}
              </span>
            </div>
          )}

          <h1 className="brief-headline">{story.headline}</h1>

          <blockquote className="brief-pullquote">{story.summary}</blockquote>

          <div className="brief-action-strip">
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta"
            >
              More details
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <div className="brief-action-icons">
              <button
                type="button"
                className="icon-action-btn"
                aria-pressed={isSaved}
                aria-label={isSaved ? 'Remove from saved' : 'Save brief'}
                title={isSaved ? 'Saved' : 'Save brief'}
                onClick={() => onToggleSave(story)}
              >
                <Bookmark
                  size={16}
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="icon-action-btn"
                aria-label="Share story link"
                title="Share story link"
                onClick={() => void handleShare()}
              >
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Share2 size={16} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <section aria-labelledby="core-brief-heading">
          <h2 id="core-brief-heading" className="brief-section-kicker">
            <span className="brief-section-dot" aria-hidden="true" />
            The Core Brief
          </h2>

          {story.brief.hasSufficientContext && corePoints.length > 0 ? (
            <div className="core-brief-list">
              {corePoints.map((point, idx) => (
                <div key={idx} className="core-brief-card">
                  <span className="step-badge" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <p className="core-brief-text">{point}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="brief-insufficient" role="note">
              <strong style={{ display: 'block', marginBottom: '0.35rem' }}>
                Limited Source Detail
              </strong>
              <p style={{ margin: 0 }}>{story.brief.insufficientNote}</p>
            </div>
          )}
        </section>

        <section className="angle-box" aria-labelledby="mba-angle-heading">
          <div className="angle-header">
            <span id="mba-angle-heading" className="angle-pill">
              <Briefcase size={13} aria-hidden="true" />
              MBA &amp; Boardroom Angle
            </span>
            <span
              style={{
                fontSize: '0.74rem',
                fontStyle: 'italic',
                color: 'var(--ink-muted)',
              }}
            >
              Interview Relevance
            </span>
          </div>

          <div className="angle-inner-card">
            <h3 className="angle-inner-title">Why It Matters</h3>
            <p className="angle-inner-text">{story.brief.whyItMatters}</p>
          </div>

          <div className="angle-inner-card">
            <h3 className="angle-inner-title">Ranking Context</h3>
            <p className="angle-inner-text">{story.rankingReason}</p>
          </div>

          {story.brief.whatMayHappenNext && (
            <div className="angle-inner-card">
              <h3 className="angle-inner-title">What to Watch Next</h3>
              <p className="angle-inner-text">
                {story.brief.whatMayHappenNext}
              </p>
            </div>
          )}
        </section>

        <section
          className="citations-section"
          aria-labelledby="citations-heading"
        >
          <div className="section-label-row">
            <h2 id="citations-heading" className="section-label">
              Transparency &amp; Source Citations
            </h2>
            <span className="section-count">
              {story.relatedCoverage.length + 1}{' '}
              {story.relatedCoverage.length === 0 ? 'Source' : 'Sources'}
            </span>
          </div>

          <div className="citation-list">
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="citation-row"
            >
              <span>
                <strong>{story.publisher}</strong> — {story.headline}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            {story.relatedCoverage.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="citation-row"
              >
                <span>
                  <strong>{item.publisher}</strong> — {item.title}
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {nextStory && (
          <section aria-label="Next story in desk">
            <button
              type="button"
              className="next-story-card"
              onClick={() => onOpenNextStory(nextStory)}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--accent-burgundy)',
                    marginBottom: '0.25rem',
                  }}
                >
                  Next in {backTopicName}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {nextStory.headline}
                </div>
              </div>
              <ArrowRight
                size={18}
                style={{ color: 'var(--accent-burgundy)', flexShrink: 0 }}
                aria-hidden="true"
              />
            </button>
          </section>
        )}
      </article>
    </main>
  );
}
