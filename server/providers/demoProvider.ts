import { DEMO_ARTICLES } from '../../shared/demoData.js';
import type { RawArticle, TopicId } from '../../shared/types.js';
import type { NewsProvider } from './types.js';

export class DemoNewsProvider implements NewsProvider {
  readonly id = 'demo';
  readonly name = 'Demo Data (Sample Briefing)';

  isConfigured(): boolean {
    return true;
  }

  async fetchByTopic(topic: TopicId): Promise<RawArticle[]> {
    return DEMO_ARTICLES.filter((article) => article.topics.includes(topic));
  }
}
