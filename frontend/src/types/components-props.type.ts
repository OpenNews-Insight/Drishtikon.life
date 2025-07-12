import {
  AnswerHistoryItem,
  IBiasSummary,
  INewsArticle,
  ISource,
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
  category?: TTopicCategory;
}
export interface INewsCardProps {
  newsArticle: INewsArticle;
  isFeaturedCard?: boolean;
  showImage?: boolean;
  showSummary?: boolean;
  language?: string;
  category?: TTopicCategory;
}

export interface ICategoryNewsGridProps {
  newsArticle: INewsArticle[];
  isFeaturedCard?: boolean;
  hideSeeMore?: boolean;
  category?: TTopicCategory;
}

export interface IHomePageCategoryNewsGridProps {
  category: TTopicCategory;
}

export interface IInfiniteNewsGridProps {
  newsArticle: INewsArticle[];
  hasMoreArticle: boolean;
  loadMoreArticle: () => void;
  isLoading: boolean;
  category: TTopicCategory;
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
