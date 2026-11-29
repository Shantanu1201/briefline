import type { FeedResponse, TopicId } from '../../shared/types.js';

export class NoConnectivityError extends Error {
  constructor(
    message = 'No internet/connectivity found. Please check your connection and try again.'
  ) {
    super(message);
    this.name = 'NoConnectivityError';
  }
}

export async function fetchTopicFeed(
  topic: TopicId,
  refresh = false
): Promise<FeedResponse> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new NoConnectivityError();
  }

  const query = new URLSearchParams({ topic });
  if (refresh) query.set('refresh', 'true');

  const baseUrl =
    (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(
      /\/$/,
      ''
    ) ?? '';

  const targetUrl = `${baseUrl}/api/news?${query.toString()}`;

  let response: Response;
  try {
    response = await fetch(targetUrl);
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Network error';
    throw new NoConnectivityError(
      `No internet/connectivity found. (${baseUrl || 'local origin'} — ${detail})`
    );
  }

  if (!response.ok) {
    let errorBody: { errorCode?: string; error?: string } | null = null;
    try {
      errorBody = (await response.json()) as {
        errorCode?: string;
        error?: string;
      };
    } catch {
      // ignore parse failure
    }

    if (
      response.status === 503 ||
      errorBody?.errorCode === 'NO_CONNECTIVITY'
    ) {
      throw new NoConnectivityError(
        errorBody?.error ??
          'No internet/connectivity found. Unable to reach live news sources.'
      );
    }

    throw new Error(errorBody?.error ?? `Feed request failed (${response.status})`);
  }

  return (await response.json()) as FeedResponse;
}
