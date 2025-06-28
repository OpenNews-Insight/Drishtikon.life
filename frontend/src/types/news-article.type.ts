export type TTopicCategory =
  | "all"
  | "খেলাধূলা"
  | "বাংলাদেশ"
  | "বিনোদন"
  | "বিশ্ব"
  | "ব্যবসায়";

export interface IDiscoveryContextProps {
  newsArticle: INewsArticle[];
  groupedNewsArticles: TGroupedNewsArticles;
  isLoading: boolean;
  lastRefreshed: Date | null;
  activeCategory: TTopicCategory;
  hasMoreArticle: boolean;
  refreshArticleData: () => void;
  toggleCategory: (category: TTopicCategory) => void;
  loadMoreArticle: () => void;
  language: string;
  setLanguage: (val: string) => void;
}

export type TPoliticalBias = "AL" | "BNP" | "Neutral";
export type TGeopoliticalBias = "Neutral" | "India" | "AntiIndia";
export type TSocioCulturalBias = "Neutral" | "Islamic" | "Secular";

export interface ISource {
  title: string;
  url: string;
  summary: string;
  bias_label: {
    political?: TPoliticalBias;
    geopolitical?: TGeopoliticalBias;
    socio_cultural?: TSocioCulturalBias;
  };
}

export interface IBiasSummaryCategory {
  urls: string[];
  summary: string;
}

export type TBiasKey =
  | "AL"
  | "BNP"
  | "Neutral"
  | "India"
  | "AntiIndia"
  | "Islamic"
  | "Secular";

export interface IBiasSummary {
  political: Record<TBiasKey, IBiasSummaryCategory>;
  geopolitical: Record<TBiasKey, IBiasSummaryCategory>;
  socio_cultural: Record<TBiasKey, IBiasSummaryCategory>;
}

export interface IInfo {
  sources: ISource[];
  bias_summary: IBiasSummary;
  source_summary: string;
  recommendations: string[];
  topics: string[];
}

export interface INewsArticle {
  _id: string;
  url: string;
  category: string;
  published_time: string;
  source: string;
  tab_name: string;
  title: string;
  final_url: string;
  last_updated: string;
  article_image: string;
  info: IInfo;
}

export type TGroupedNewsArticles = Record<string, INewsArticle[]>;
