import { useCallback, useEffect, useState } from 'react';
import { isValidTopicId } from '../shared/topics.js';
import type { FeedResponse, StoryItem, TopicId } from '../shared/types.js';
import { fetchTopicFeed } from './api/newsApi.js';
import { Header } from './components/Header.js';
import { HomePage } from './pages/HomePage.js';
import { StoryBriefPage } from './pages/StoryBriefPage.js';
import {
  type FeedFilter,
  type FeedSort,
  TopicFeedPage,
} from './pages/TopicFeedPage.js';

type RouteView =
  | { page: 'home' }
  | { page: 'feed'; topic: TopicId }
  | { page: 'brief'; topic: TopicId; storyId: string };

function readInitialRoute(): RouteView {
  const params = new URLSearchParams(window.location.search);
  const topicParam = params.get('topic');
  const storyParam = params.get('story');
  if (isValidTopicId(topicParam)) {
    if (storyParam) {
      return { page: 'brief', topic: topicParam, storyId: storyParam };
    }
    return { page: 'feed', topic: topicParam };
  }
  return { page: 'home' };
}

export function App() {
  const [route, setRoute] = useState<RouteView>(readInitialRoute);
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);

  // Preserved feed context when navigating to Page 3 and returning to Page 2
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [sort, setSort] = useState<FeedSort>('importance');
  const [searchQuery, setSearchQuery] = useState('');

  const loadTopic = useCallback(async (topic: TopicId, refresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTopicFeed(topic, refresh);
      setFeed(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load feed.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (route.page === 'feed' || route.page === 'brief') {
      if (!feed || feed.topic !== route.topic) {
        void loadTopic(route.topic);
      }
    }
  }, [route, feed, loadTopic]);

  // Sync URL query params so browser back/forward works naturally
  useEffect(() => {
    const params = new URLSearchParams();
    if (route.page === 'feed') {
      params.set('topic', route.topic);
    } else if (route.page === 'brief') {
      params.set('topic', route.topic);
      params.set('story', route.storyId);
    }
    const query = params.toString();
    const nextUrl = query ? `?${query}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [route]);

  const handleGoHome = () => {
    setSelectedStory(null);
    setRoute({ page: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (topic: TopicId) => {
    setSelectedStory(null);
    // Reset filters when switching to a different topic
    if (route.page !== 'feed' || route.topic !== topic) {
      setFilter('all');
      setSearchQuery('');
    }
    setRoute({ page: 'feed', topic });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStory = (story: StoryItem) => {
    if (route.page !== 'feed') return;
    setSelectedStory(story);
    setRoute({ page: 'brief', topic: route.topic, storyId: story.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToFeed = () => {
    if (route.page === 'brief') {
      setRoute({ page: 'feed', topic: route.topic });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeStory =
    selectedStory ??
    (route.page === 'brief'
      ? feed?.stories.find((s) => s.id === route.storyId) ?? null
      : null);

  return (
    <>
      <Header
        mode={route.page === 'home' ? undefined : feed?.mode}
        onGoHome={handleGoHome}
      />

      {route.page === 'home' && <HomePage onSelectTopic={handleSelectTopic} />}

      {route.page === 'feed' && (
        <TopicFeedPage
          topic={route.topic}
          feed={feed}
          loading={loading}
          error={error}
          filter={filter}
          sort={sort}
          searchQuery={searchQuery}
          onFilterChange={setFilter}
          onSortChange={setSort}
          onSearchChange={setSearchQuery}
          onSelectTopic={handleSelectTopic}
          onOpenStory={handleOpenStory}
          onRefresh={() => void loadTopic(route.topic, true)}
          onGoHome={handleGoHome}
        />
      )}

      {route.page === 'brief' && activeStory && (
        <StoryBriefPage
          story={activeStory}
          fromTopic={route.topic}
          onBackToFeed={handleBackToFeed}
        />
      )}

      {route.page === 'brief' && !activeStory && !loading && (
        <main className="brief-container">
          <div className="empty-state">
            <h3>Story not found in current feed</h3>
            <p>Return to the topic desk to browse the latest stories.</p>
            <button
              type="button"
              className="secondary-btn"
              onClick={handleBackToFeed}
            >
              Back to feed
            </button>
          </div>
        </main>
      )}
    </>
  );
}

export default App;
