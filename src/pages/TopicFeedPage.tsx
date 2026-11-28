import { Menu, RefreshCw, Search, X } from 'lucide-react';
import { type RefObject, useEffect, useMemo, useState } from 'react';
import { TOPIC_MAP } from '../../shared/topics.js';
import type { FeedResponse, StoryItem, TopicId } from '../../shared/types.js';
import { EmptyState } from '../components/EmptyState.js';
import { StoryCard } from '../components/StoryCard.js';
import { TopicSidebar } from '../components/TopicSidebar.js';

export type FeedFilter = 'all' | 'breaking' | 'trending';
export type RegionFilter = 'all' | 'india' | 'international';
export type FeedSort = 'importance' | 'newest';

interface TopicFeedPageProps {
  topic: TopicId;
  feed: FeedResponse | null;
  loading: boolean;
  error: string | null;
  isConnectivityError: boolean;
  filter: FeedFilter;
  regionFilter: RegionFilter;
  sort: FeedSort;
  searchQuery: string;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  highlightedStoryId?: string | null;
  savedIds: Set<string>;
  onToggleSave: (story: StoryItem) => void;
  onFilterChange: (filter: FeedFilter) => void;
  onRegionFilterChange: (region: RegionFilter) => void;
  onSortChange: (sort: FeedSort) => void;
  onSearchChange: (q: string) => void;
  onSelectTopic: (topic: TopicId) => void;
  onOpenStory: (story: StoryItem, visibleList: StoryItem[]) => void;
  onRefresh: () => void;
  onGoHome: () => void;
}

export function TopicFeedPage({
  topic,
  feed,
  loading,
  error,
  isConnectivityError,
  filter,
  regionFilter,
  sort,
  searchQuery,
  searchInputRef,
  highlightedStoryId,
  savedIds,
  onToggleSave,
  onFilterChange,
  onRegionFilterChange,
  onSortChange,
  onSearchChange,
  onSelectTopic,
  onOpenStory,
  onRefresh,
  onGoHome,
}: TopicFeedPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const topicDef = TOPIC_MAP[topic];

  useEffect(() => {
    if (!highlightedStoryId || loading) return;
    const el = document.getElementById(`story-${highlightedStoryId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightedStoryId, loading]);

  const visibleStories = useMemo(() => {
    if (!feed) return [];
    const query = searchQuery.trim().toLowerCase();

    const filtered = feed.stories.filter((story) => {
      if (filter === 'breaking' && !story.isBreaking) return false;
      if (filter === 'trending' && !story.isTrending) return false;
      if (regionFilter !== 'all' && story.region !== regionFilter) return false;

      if (query) {
        const inHeadline = story.headline.toLowerCase().includes(query);
        const inPublisher = story.publisher.toLowerCase().includes(query);
        const inSummary = story.summary.toLowerCase().includes(query);
        if (!inHeadline && !inPublisher && !inSummary) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'newest') {
        return (
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      }
      return b.relevanceScore - a.relevanceScore;
    });
  }, [feed, filter, regionFilter, sort, searchQuery]);

  const resetFilters = () => {
    onFilterChange('all');
    onRegionFilterChange('all');
    onSearchChange('');
  };

  return (
    <div className="feed-shell">
      <TopicSidebar
        activeTopic={topic}
        onSelectTopic={onSelectTopic}
        onGoHome={onGoHome}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="feed-main">
        <div className="feed-header">
          <div className="feed-header-top">
            <span className="feed-kicker">
              Desk {topicDef.sectionCode} · {topicDef.cue}
            </span>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button
                type="button"
                className="mobile-topic-trigger"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={15} aria-hidden="true" />
                Topics
              </button>

              <button
                type="button"
                className="text-link-btn"
                onClick={onRefresh}
                disabled={loading}
                aria-label="Refresh feed"
              >
                <RefreshCw size={14} aria-hidden="true" />
                Refresh
              </button>
            </div>
          </div>

          <h1 className="feed-title">{topicDef.name}</h1>
          <p className="feed-subtitle">{topicDef.description}</p>
        </div>

        <div className="controls-bar" role="region" aria-label="Feed controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div className="filter-group" role="group" aria-label="Filter stories">
              {(['all', 'breaking', 'trending'] as FeedFilter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className="filter-pill"
                  aria-pressed={filter === item}
                  onClick={() => onFilterChange(item)}
                >
                  {item === 'all'
                    ? 'All'
                    : item === 'breaking'
                      ? 'Breaking'
                      : 'Trending'}
                </button>
              ))}
            </div>

            <div className="filter-group" role="group" aria-label="Filter by region">
              {(['all', 'india', 'international'] as RegionFilter[]).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  className="filter-pill"
                  aria-pressed={regionFilter === reg}
                  onClick={() => onRegionFilterChange(reg)}
                >
                  {reg === 'all'
                    ? 'All Regions'
                    : reg === 'india'
                      ? 'India'
                      : 'International'}
                </button>
              ))}
            </div>
          </div>

          <div className="controls-right">
            <div className="search-box">
              <Search size={15} className="search-icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                className="search-input"
                placeholder="Search headlines or publishers..."
                aria-label="Search headlines or publishers"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="sort-select-wrap">
              <span>Sort</span>
              <select
                className="sort-select"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as FeedSort)}
                aria-label="Sort stories"
              >
                <option value="importance">Importance</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>

        {loading && (
          <div className="empty-state" role="status">
            <h3>Loading {topicDef.name} briefing...</h3>
            <p>
              Fetching and ranking live stories from configured business
              publishers.
            </p>
          </div>
        )}

        {!loading && error && (
          <EmptyState
            title={
              isConnectivityError
                ? 'No internet/connectivity found'
                : 'Could not load this desk'
            }
            description={error}
            isConnectivityError={isConnectivityError}
            onReset={onRefresh}
            resetLabel="Try again"
          />
        )}

        {!loading && !error && visibleStories.length === 0 && (
          <EmptyState
            title="No stories match your current view"
            description={
              filter !== 'all' || searchQuery
                ? 'Try clearing your search or switching the filter back to All.'
                : 'No stories were returned for this topic right now.'
            }
            onReset={filter !== 'all' || searchQuery ? resetFilters : undefined}
          />
        )}

        {!loading && !error && visibleStories.length > 0 && (
          <div className="story-list">
            {visibleStories.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                isSaved={savedIds.has(story.id)}
                isHighlighted={highlightedStoryId === story.id}
                onToggleSave={onToggleSave}
                onOpenStory={(selected) => onOpenStory(selected, visibleStories)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
