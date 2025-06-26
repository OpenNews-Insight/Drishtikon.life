import {
  AnswerHistoryItem,
  IBiasSummary,
  INewsArticle,
  ISource,
  TGroupedNewsArticles,
  TTopicCategory,
} from "@/types";
import { ReactNode } from "react";

export interface IEmptyPlaceHolderProps {
  title: string;
  description: string;
}

export interface ISentimentMeterProps {
  value: number; // -1 to 1 where -1 is negative, 0 is neutral, 1 is positive
}
export interface INewsCardSmallProps {
  newsArticle: INewsArticle;
  activeCategory?: TTopicCategory;
}
export interface INewsCardProps {
  newsArticle: INewsArticle;
  isFeaturedCard?: boolean;
  showImage?: boolean;
  showSummary?: boolean;
  language?: string;
  activeCategory?: TTopicCategory;
}
export interface IDiscoveryProviderProps {
  children: ReactNode;
}

export interface IHomeTopSectionProps {
  groupedNewsArticles: TGroupedNewsArticles;
  language: string;
}
export interface ICategoryNewsGridProps {
  newsArticle: INewsArticle[];
  isFeaturedCard?: boolean;
  hideSeeMore?: boolean;
  activeCategory?: TTopicCategory;
}

export interface IInfiniteNewsGridProps {
  newsArticle: INewsArticle[];
  hasMoreArticle: boolean;
  loadMoreArticle: () => void;
  isLoading: boolean;
  activeCategory: TTopicCategory;
  gridContainerRef?: React.RefObject<HTMLDivElement>;
}
export interface IArticleLeftSideLayoutProps {
  newsArticle: INewsArticle;
}
export interface IArticleRightSideLayoutProps {
  newsArticle: INewsArticle;
}

export interface IBiasSummeriseProps {
  summaryData: IBiasSummary;
}
export interface INewsSourceDashboardProps {
  sources: ISource[];
}

export interface INewsArticleFollowupProps {
  newsArticle: INewsArticle;
}

export interface NewsFollowupPanelProps {
  onSend: (query: string) => void;
  answerHistory: AnswerHistoryItem[];
  answerLoading: boolean;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  relatedQuestions?: string[];
}
