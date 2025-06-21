export type SourceType = {
  title: string;
  url: string;
  source: string;
  date?: string;
};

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
  info: {
    image: string;
    recommendations: string[];
    sources: string[];
    summary: {
      main: {
        language: {
          bn: string;
          en: string;
        };
      };
    };
  };
}

export type TGroupedNewsArticles = Record<string, INewsArticle[]>;
