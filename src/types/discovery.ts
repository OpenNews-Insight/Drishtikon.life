
export type SourceType = {
  title: string;
  url: string;
  source: string;
  date?: string;
};

export type TopicCategory = 
  | 'technology'
  | 'science'
  | 'world'
  | 'business'
  | 'health'
  | 'entertainment'
  | 'bengali';

export type DiscoveryTopic = {
  id: string;
  question: string;
  summary: string;
  sources: SourceType[];
  category: TopicCategory;
  dateAdded: string;
  popularity: number;
  sentiment?: number; // -1 to 1 (negative to positive)
  bias?: number; // 0 to 1 (unbiased to highly biased)
  language?: string; // 'en', 'bn', etc.
};
