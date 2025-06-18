export type SourceType = {
  title: string;
  url: string;
  source: string;
  date?: string;
};

export type TopicCategory =
  | "technology"
  | "science"
  | "world"
  | "business"
  | "health"
  | "entertainment"
  | "bengali";

export type PoliticalBias =
  | "awami"
  | "bnp"
  | "jamat"
  | "jashod"
  | "niropekkho"
  | "secular";

export type DiscoveryTopic = {
  id: string;
  question: string;
  summary: string;
  sources: SourceType[];
  category: TopicCategory;
  dateAdded: string;
  popularity: number;
  bias?: number;
  politicalBias?: PoliticalBias;
  language?: string;
};

export interface IDiscoveryContextProps {
  topics: DiscoveryTopic[];
  filteredTopics: DiscoveryTopic[];
  visibleTopics: DiscoveryTopic[];
  isLoading: boolean;
  lastRefreshed: Date | null;
  activeCategories: TopicCategory[];
  hasMore: boolean;
  refreshTopics: () => void;
  toggleCategory: (category: TopicCategory) => void;
  loadMore: () => void;
  language: string;
  setLanguage: (val: string) => void;
}
