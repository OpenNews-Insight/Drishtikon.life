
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

export type PoliticalBias = 
  | 'awami'
  | 'bnp'
  | 'jamat'
  | 'jashod'
  | 'niropekkho'
  | 'secular';

export type DiscoveryTopic = {
  id: string;
  question: string;
  summary: string;
  sources: SourceType[];
  category: TopicCategory;
  dateAdded: string;
  popularity: number;
  sentiment?: number;
  bias?: number;
  politicalBias?: PoliticalBias;
  language?: string;
};
