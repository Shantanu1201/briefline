import { TOPIC_MAP } from '../../shared/topics.js';
import type { StoryItem, TopicId } from '../../shared/types.js';
import { fetchTopicFeed } from '../api/newsApi.js';

export const NOTIFICATION_INTERVAL_MS = 4 * 60 * 1000; // 4 minutes
const PREF_KEY = 'briefline_notifications_v1';

const PRIORITY_TOPICS: TopicId[] = [
  'finance-markets',
  'business-strategy',
  'economy-policy',
  'india',
  'international',
];

export interface NotificationPrefs {
  enabled: boolean;
  lastCheckAt: number;
  lastNotifiedIds: string[];
}

export function loadNotificationPrefs(): NotificationPrefs {
  try {
    const raw = window.localStorage.getItem(PREF_KEY);
    if (!raw) {
      return { enabled: false, lastCheckAt: 0, lastNotifiedIds: [] };
    }
    const parsed = JSON.parse(raw) as Partial<NotificationPrefs>;
    return {
      enabled: Boolean(parsed.enabled),
      lastCheckAt: typeof parsed.lastCheckAt === 'number' ? parsed.lastCheckAt : 0,
      lastNotifiedIds: Array.isArray(parsed.lastNotifiedIds)
        ? parsed.lastNotifiedIds.slice(0, 30)
        : [],
    };
  } catch {
    return { enabled: false, lastCheckAt: 0, lastNotifiedIds: [] };
  }
}

export function saveNotificationPrefs(prefs: NotificationPrefs): void {
  try {
    window.localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

export async function requestAlertPermission(): Promise<NotificationPermission> {
  if (typeof Notification === 'undefined') {
    return 'denied';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  return Notification.requestPermission();
}

async function showBrieflineNotification(
  story: StoryItem,
  topic: TopicId
): Promise<void> {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
    return;
  }

  const topicName = TOPIC_MAP[topic]?.name ?? 'Briefline';
  const targetUrl = `/?topic=${encodeURIComponent(topic)}&highlight=${encodeURIComponent(story.id)}`;
  const title = `${topicName} · ${story.publisher}`;
  const options: NotificationOptions = {
    body: story.headline,
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: `briefline-${story.id}`,
    data: { url: targetUrl },
  };

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, options);
      return;
    } catch {
      // fall back to window.Notification
    }
  }

  const notif = new Notification(title, options);
  notif.onclick = () => {
    window.focus();
    window.location.assign(targetUrl);
    notif.close();
  };
}

/**
 * Checks priority MBA desks for the highest-impact recent story that hasn't
 * been notified yet, and fires a notification linking directly to Page 2.
 */
export async function checkAndNotifyImportantNews(
  preferredTopic?: TopicId
): Promise<boolean> {
  const prefs = loadNotificationPrefs();
  if (!prefs.enabled) return false;

  const topicsToCheck: TopicId[] = preferredTopic
    ? [preferredTopic, ...PRIORITY_TOPICS.filter((t) => t !== preferredTopic)]
    : PRIORITY_TOPICS;

  const seen = new Set(prefs.lastNotifiedIds);
  let bestCandidate: { story: StoryItem; topic: TopicId } | null = null;

  for (const topic of topicsToCheck.slice(0, 3)) {
    try {
      const feed = await fetchTopicFeed(topic, true);
      const candidate = feed.stories.find((s) => !seen.has(s.id));
      if (
        candidate &&
        (!bestCandidate ||
          candidate.relevanceScore > bestCandidate.story.relevanceScore)
      ) {
        bestCandidate = { story: candidate, topic };
      }
    } catch {
      // skip failing topic without throwing
    }
  }

  const updatedPrefs: NotificationPrefs = {
    ...prefs,
    lastCheckAt: Date.now(),
    lastNotifiedIds: bestCandidate
      ? [bestCandidate.story.id, ...prefs.lastNotifiedIds].slice(0, 30)
      : prefs.lastNotifiedIds,
  };
  saveNotificationPrefs(updatedPrefs);

  if (bestCandidate) {
    await showBrieflineNotification(bestCandidate.story, bestCandidate.topic);
    return true;
  }

  return false;
}
