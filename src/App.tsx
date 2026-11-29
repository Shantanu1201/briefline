import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isValidTopicId } from '../shared/topics.js';
import type { FeedResponse, StoryItem, TopicId } from '../shared/types.js';
import { fetchTopicFeed, NoConnectivityError } from './api/newsApi.js';
import { BottomNav, type NavTab } from './components/BottomNav.js';
import { Header } from './components/Header.js';
import { HomePage } from './pages/HomePage.js';
import { SavedPage } from './pages/SavedPage.js';
import { StoryBriefPage } from './pages/StoryBriefPage.js';
import {
  type FeedFilter,
  type FeedSort,
  type RegionFilter,
  TopicFeedPage,
} from './pages/TopicFeedPage.js';
import {
  checkAndNotifyImportantNews,
  loadNotificationPrefs,
  NOTIFICATION_INTERVAL_MS,
  registerNativeNotificationClickHandler,
  requestAlertPermission,
  saveNotificationPrefs,
} from './utils/notifications.js';

type RouteView =
  | { page: 'home' }
  | { page: 'saved' }
  | { page: 'feed'; topic: TopicId; highlightStoryId?: string }
  | { page: 'brief'; topic: TopicId; storyId: string };

const SAVED_STORAGE_KEY = 'briefline_saved_stories_v1';

function loadSavedStories(): StoryItem[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoryItem[]) : [];
  } catch {
    return [];
  }
}

function readInitialRoute(): RouteView {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  if (viewParam === 'saved') {
    return { page: 'saved' };
  }
  const topicParam = params.get('topic');
  const storyParam = params.get('story');
  const highlightParam = params.get('highlight') || undefined;
  if (isValidTopicId(topicParam)) {
    if (storyParam) {
      return { page: 'brief', topic: topicParam, storyId: storyParam };
    }
    return { page: 'feed', topic: topicParam, highlightStoryId: highlightParam };
  }
  return { page: 'home' };
}

export function App() {
  const [route, setRoute] = useState<RouteView>(readInitialRoute);
  const [lastTopic, setLastTopic] = useState<TopicId>('finance-markets');
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConnectivityError, setIsConnectivityError] = useState(false);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [visibleFeedStories, setVisibleFeedStories] = useState<StoryItem[]>([]);
  const [savedStories, setSavedStories] =
    useState<StoryItem[]>(loadSavedStories);
  const [alertsEnabled, setAlertsEnabled] = useState<boolean>(
    () => loadNotificationPrefs().enabled
  );
  const [alertStatusMsg, setAlertStatusMsg] = useState<string | null>(null);

  // Preserved feed context when navigating to Page 3 and returning to Page 2
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [sort, setSort] = useState<FeedSort>('importance');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const savedIds = useMemo(
    () => new Set(savedStories.map((s) => s.id)),
    [savedStories]
  );

  const handleToggleSave = (story: StoryItem) => {
    setSavedStories((prev) => {
      const exists = prev.some((s) => s.id === story.id);
      const next = exists
        ? prev.filter((s) => s.id !== story.id)
        : [story, ...prev];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const loadTopic = useCallback(async (topic: TopicId, refresh = false) => {
    setLoading(true);
    setError(null);
    setIsConnectivityError(false);
    try {
      const data = await fetchTopicFeed(topic, refresh);
      setFeed(data);
    } catch (err) {
      if (err instanceof NoConnectivityError) {
        setIsConnectivityError(true);
        setError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'Unable to load feed.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (route.page === 'feed' || route.page === 'brief') {
      setLastTopic(route.topic);
      if (!feed || feed.topic !== route.topic) {
        void loadTopic(route.topic);
      }
    }
  }, [route, feed, loadTopic]);

  // Sync URL query params
  useEffect(() => {
    const params = new URLSearchParams();
    if (route.page === 'saved') {
      params.set('view', 'saved');
    } else if (route.page === 'feed') {
      params.set('topic', route.topic);
      if (route.highlightStoryId) {
        params.set('highlight', route.highlightStoryId);
      }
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
    if (route.page !== 'feed' || route.topic !== topic) {
      setFilter('all');
      setRegionFilter('all');
      setSearchQuery('');
    }
    setLastTopic(topic);
    setRoute({ page: 'feed', topic });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStory = (story: StoryItem, listContext?: StoryItem[]) => {
    const targetTopic =
      route.page === 'feed' || route.page === 'brief'
        ? route.topic
        : story.topics[0] ?? lastTopic;
    if (listContext) {
      setVisibleFeedStories(listContext);
    }
    setSelectedStory(story);
    setRoute({ page: 'brief', topic: targetTopic, storyId: story.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToFeed = () => {
    if (route.page === 'brief') {
      setRoute({ page: 'feed', topic: route.topic });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBottomNav = (tab: NavTab) => {
    if (tab === 'brief') {
      handleGoHome();
    } else if (tab === 'desks') {
      handleSelectTopic(lastTopic);
    } else if (tab === 'saved') {
      setRoute({ page: 'saved' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'search') {
      if (route.page !== 'feed') {
        setRoute({ page: 'feed', topic: lastTopic });
      }
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    }
  };

  const showAlertToast = (msg: string) => {
    setAlertStatusMsg(msg);
    window.setTimeout(() => {
      setAlertStatusMsg((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleToggleAlerts = async () => {
    const prefs = loadNotificationPrefs();
    if (prefs.enabled) {
      saveNotificationPrefs({ ...prefs, enabled: false });
      setAlertsEnabled(false);
      showAlertToast('News notifications turned off.');
      return;
    }

    const permission = await requestAlertPermission();
    if (permission !== 'granted') {
      setAlertsEnabled(false);
      showAlertToast(
        'Notification permission denied. Allow notifications in system settings.'
      );
      return;
    }

    saveNotificationPrefs({ ...prefs, enabled: true });
    setAlertsEnabled(true);
    showAlertToast('News notifications on (checking every 10 min).');
    void checkAndNotifyImportantNews(lastTopic);
  };

  const navigateFromNotificationUrl = useCallback((url: string) => {
    try {
      const parsed = new URL(url, window.location.origin);
      const topicParam = parsed.searchParams.get('topic');
      const highlightParam = parsed.searchParams.get('highlight') || undefined;
      if (isValidTopicId(topicParam)) {
        setFilter('all');
        setRegionFilter('all');
        setSearchQuery('');
        setRoute({
          page: 'feed',
          topic: topicParam,
          highlightStoryId: highlightParam,
        });
      }
    } catch {
      // ignore invalid URL
    }
  }, []);

  // Run 10-minute important-news notification checks while enabled
  useEffect(() => {
    if (!alertsEnabled) return;

    const prefs = loadNotificationPrefs();
    if (Date.now() - prefs.lastCheckAt >= NOTIFICATION_INTERVAL_MS) {
      void checkAndNotifyImportantNews(lastTopic);
    }

    const timer = window.setInterval(() => {
      void checkAndNotifyImportantNews(lastTopic);
    }, NOTIFICATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [alertsEnabled, lastTopic]);

  // Listen for notification clicks from Service Worker (web) and Capacitor (native)
  useEffect(() => {
    const cleanupNative = registerNativeNotificationClickHandler(
      navigateFromNotificationUrl
    );

    if (!('serviceWorker' in navigator)) {
      return cleanupNative;
    }
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; url?: string } | undefined;
      if (data?.type !== 'BRIEFLINE_NAVIGATE' || !data.url) return;
      navigateFromNotificationUrl(data.url);
    };
    navigator.serviceWorker.addEventListener('message', onMessage);
    return () => {
      cleanupNative();
      navigator.serviceWorker.removeEventListener('message', onMessage);
    };
  }, [navigateFromNotificationUrl]);

  const activeBottomTab: NavTab =
    route.page === 'home'
      ? 'brief'
      : route.page === 'saved'
        ? 'saved'
        : 'desks';

  const activeStory =
    selectedStory ??
    (route.page === 'brief'
      ? feed?.stories.find((s) => s.id === route.storyId) ??
        savedStories.find((s) => s.id === route.storyId) ??
        null
      : null);

  const storyPool =
    visibleFeedStories.length > 0 ? visibleFeedStories : feed?.stories ?? [];
  const currentIdx = activeStory
    ? storyPool.findIndex((s) => s.id === activeStory.id)
    : -1;
  const nextStory =
    currentIdx >= 0 && currentIdx + 1 < storyPool.length
      ? storyPool[currentIdx + 1]
      : null;

  return (
    <>
      <Header
        savedCount={savedStories.length}
        alertsEnabled={alertsEnabled}
        onToggleAlerts={() => void handleToggleAlerts()}
        onGoHome={handleGoHome}
        onOpenSaved={() => {
          setRoute({ page: 'saved' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {alertStatusMsg && (
        <div className="alert-toast" role="status" aria-live="polite">
          {alertStatusMsg}
        </div>
      )}

      {route.page === 'home' && <HomePage onSelectTopic={handleSelectTopic} />}

      {route.page === 'saved' && (
        <SavedPage
          savedStories={savedStories}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onOpenStory={(story) => handleOpenStory(story, savedStories)}
          onGoHome={handleGoHome}
        />
      )}

      {route.page === 'feed' && (
        <TopicFeedPage
          topic={route.topic}
          feed={feed}
          loading={loading}
          error={error}
          isConnectivityError={isConnectivityError}
          filter={filter}
          regionFilter={regionFilter}
          sort={sort}
          searchQuery={searchQuery}
          searchInputRef={searchInputRef}
          highlightedStoryId={route.highlightStoryId}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onFilterChange={setFilter}
          onRegionFilterChange={setRegionFilter}
          onSortChange={setSort}
          onSearchChange={setSearchQuery}
          onSelectTopic={handleSelectTopic}
          onOpenStory={(story, list) => handleOpenStory(story, list)}
          onRefresh={() => void loadTopic(route.topic, true)}
          onGoHome={handleGoHome}
        />
      )}

      {route.page === 'brief' && activeStory && (
        <StoryBriefPage
          story={activeStory}
          fromTopic={route.topic}
          nextStory={nextStory}
          isSaved={savedIds.has(activeStory.id)}
          onToggleSave={handleToggleSave}
          onBackToFeed={handleBackToFeed}
          onOpenNextStory={(next) => handleOpenStory(next, storyPool)}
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

      <BottomNav activeTab={activeBottomTab} onSelectTab={handleBottomNav} />
    </>
  );
}

export default App;
