import {
  IBiasSummary,
  INewsArticle,
  ISource,
  PanelModeValue,
  TTopicCategory,
} from "@/types";

import { TextareaHTMLAttributes, KeyboardEvent, ChangeEvent } from "react";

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
  isLoading?: boolean;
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
  isLoading: boolean;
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

export interface AutoResizeTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  className?: string;
}

export interface FollowUpFormProps {
  input: string;
  setInput: (value: string) => void;
  onSend: (input: string) => void;
}

export interface RelatedQuestionsProps {
  relatedQuestions: string[];
  onSend: (question: string) => void;
}

export interface PanelModeSelectProps {
  panelMode: PanelModeValue;
  setPanelMode: (value: PanelModeValue) => void;
}
export interface AnalysisFollowupPanelProps {
  input: string;
  setInput: (input: string) => void;
  onSend: (
    query: string,
    callback: (response: string, citations?: string[]) => void
  ) => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  relatedQuestions?: string[];
}

export interface CoverageDetailsProps {
  newsArticle: INewsArticle;
}
