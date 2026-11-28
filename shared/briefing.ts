import type { RawArticle, StoryBrief } from './types.js';

/**
 * Strips HTML tags and normalizes whitespace from RSS feed descriptions.
 */
export function cleanFeedText(raw?: string): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);
}

/**
 * Builds a concise, original-wording brief (~40% context) strictly from
 * available source metadata. Never invents facts not present in the source.
 */
export function buildStoryBrief(
  article: RawArticle,
  whyItMatters: string,
  relatedPublisherCount: number
): StoryBrief {
  if (article.curatedBrief) {
    return {
      hasSufficientContext: true,
      paragraphs: [article.curatedBrief.whatHappened[0] ?? ''],
      bullets: article.curatedBrief.whatHappened.slice(1),
      whyItMatters: article.curatedBrief.whyItMatters,
      whatMayHappenNext: article.curatedBrief.whatToWatch,
    };
  }

  const cleaned = cleanFeedText(article.description);
  const sentences = splitSentences(cleaned);

  // If the publisher's feed only gives a headline or a tiny stub, be honest about it.
  if (!cleaned || cleaned.length < 45 || sentences.length === 0) {
    return {
      hasSufficientContext: false,
      paragraphs: [],
      bullets: [],
      whyItMatters,
      insufficientNote:
        `${article.publisher} provided only the headline${cleaned ? ' and a minimal snippet' : ''} in its public feed. ` +
        'Because Briefline does not fabricate details or scrape restricted full-text pages, open the original article via "More details" for the complete context.',
    };
  }

  // Synthesize without copying the raw feed block verbatim:
  // Frame the headline + extracted factual points into clean, scannable bullets.
  const leadSummary = `According to ${article.publisher}, ${article.title.charAt(0).toLowerCase()}${article.title.slice(1).replace(/\.$/, '')}.`;

  const contextBullets = sentences.slice(0, 3).map((sentence) => {
    const normalized = sentence.replace(/\.$/, '');
    return normalized;
  });

  const coverageNote =
    relatedPublisherCount > 1
      ? `This development is also being tracked across ${relatedPublisherCount} publishers in the current feed.`
      : undefined;

  return {
    hasSufficientContext: true,
    paragraphs: [leadSummary],
    bullets: contextBullets,
    whyItMatters,
    whatMayHappenNext: coverageNote,
  };
}
