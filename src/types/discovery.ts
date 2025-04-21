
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
  | 'entertainment';

export type DiscoveryTopic = {
  id: string;
  question: string;
  summary: string;
  sources: SourceType[];
  category: TopicCategory;
  dateAdded: string;
  popularity: number;
};
