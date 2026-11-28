import { ArrowRight, Bookmark } from 'lucide-react';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { StoryItem } from '../../shared/types.js';
import { formatPublishedDateTime } from '../utils/dateFormat.js';

interface StoryCardProps {
  story: StoryItem;
  isSaved: boolean;
  isHighlighted?: boolean;
  onToggleSave: (story: StoryItem) => void;
  onOpenStory: (story: StoryItem) => void;
}

export function StoryCard({
  story,
  isSaved,
  isHighlighted = false,
  onToggleSave,
  onOpenStory,
}: StoryCardProps) {
  const topicLabels = story.topics
    .map((id) => TOPIC_MAP[id]?.name)
    .filter(Boolean);

  return (
    <article
      id={`story-${story.id}`}
      className={`story-card${isHighlighted ? ' story-card--highlighted' : ''}`}
    >
      <div className="story-meta-top">
        <div className="story-meta-row">
          <span className="story-publisher">{story.publisher}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={story.publishedAt}>
            {formatPublishedDateTime(story.publishedAt)}
          </time>
          {story.isBreaking && (
            <span className="badge badge--breaking">Breaking</span>
          )}
          {story.isTrending && (
            <span
              className="badge badge--trending"
              title={`Covered by ${story.relatedCoverage.length + 1} publishers in this feed`}
            >
              Trending · {story.relatedCoverage.length + 1} sources
            </span>
          )}
        </div>

        <button
          type="button"
          className="icon-action-btn"
          aria-pressed={isSaved}
          aria-label={isSaved ? 'Remove from saved briefs' : 'Save brief'}
          onClick={() => onToggleSave(story)}
        >
          <Bookmark
            size={15}
            fill={isSaved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <button
        type="button"
        className="story-headline-btn"
        onClick={() => onOpenStory(story)}
      >
        <h3 className="story-headline">{story.headline}</h3>
      </button>

      <p className="story-summary">{story.summary}</p>

      {story.whyItMatters && (
        <div className="story-why-box">
          <span className="story-why-label">Why it matters:</span>
          <span>{story.whyItMatters}</span>
        </div>
      )}

      <div className="story-footer-row">
        <div className="tag-list" aria-label="Topic tags">
          <span className="tag-chip">
            {story.region === 'india' ? 'India' : 'International'}
          </span>
          {topicLabels.map((label) => (
            <span key={label} className="tag-chip">
              {label}
            </span>
          ))}
          {story.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="read-brief-btn"
          onClick={() => onOpenStory(story)}
        >
          Read brief
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
