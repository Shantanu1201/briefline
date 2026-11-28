import { ArrowLeft } from 'lucide-react';
import type { StoryItem } from '../../shared/types.js';
import { EmptyState } from '../components/EmptyState.js';
import { StoryCard } from '../components/StoryCard.js';

interface SavedPageProps {
  savedStories: StoryItem[];
  savedIds: Set<string>;
  onToggleSave: (story: StoryItem) => void;
  onOpenStory: (story: StoryItem) => void;
  onGoHome: () => void;
}

export function SavedPage({
  savedStories,
  savedIds,
  onToggleSave,
  onOpenStory,
  onGoHome,
}: SavedPageProps) {
  return (
    <main className="brief-container">
      <div className="brief-back-row">
        <button type="button" className="text-link-btn" onClick={onGoHome}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Desks
        </button>
      </div>

      <div className="feed-header">
        <span className="feed-kicker">Reading List</span>
        <h1 className="feed-title">Saved Briefs</h1>
        <p className="feed-subtitle">
          Stories you bookmarked for interview prep and business discussions.
        </p>
      </div>

      {savedStories.length === 0 ? (
        <EmptyState
          title="No saved briefs yet"
          description="Tap the bookmark icon on any story card or brief to save it here for quick review."
          onReset={onGoHome}
          resetLabel="Browse desks"
        />
      ) : (
        <div className="story-list">
          {savedStories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              isSaved={savedIds.has(story.id)}
              onToggleSave={onToggleSave}
              onOpenStory={onOpenStory}
            />
          ))}
        </div>
      )}
    </main>
  );
}
