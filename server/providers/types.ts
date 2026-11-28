import type { RawArticle, TopicId } from '../../shared/types.js';

export interface NewsProvider {
  readonly id: string;
  readonly name: string;
  isConfigured(): boolean;
  fetchByTopic(topic: TopicId): Promise<RawArticle[]>;
}
