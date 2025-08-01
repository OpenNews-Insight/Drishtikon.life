export type TTopicCategory =
  | "all"
  | "bangladesh"
  | "world"
  | "sports"
  | "business"
  | "entertainment";

export type TCategory =
  | "হোম"
  | "খেলাধূলা"
  | "বাংলাদেশ"
  | "বিনোদন"
  | "বিশ্ব"
  | "ব্যবসায়";

export interface IBiasLabel {
  political: string;
  geopolitical: string;
  socio_cultural: string;
}

export type TPoliticalBias = "AL" | "Centrist/Watchdog" | "BNP" | "Unknown";

export type TGeopoliticalBias =
  | "Pro-India"
  | "Anti-India"
  | "Neutral/National Interest"
  | "Unknown";

export type TSocioCulturalBias =
  | "Secular/Liberal"
  | "Islamist/Conservative"
  | "Moderate"
  | "Unknown";

export type TBiasKey = TPoliticalBias | TGeopoliticalBias | TSocioCulturalBias;
export interface ISource {
  title: string;
  url: string;
  summary: string;
  source: string;
  published_time: string;
  article_image: string;
  final_url: string;
  bias_label: IBiasLabel;
  disk_file_path: string;
}

export interface IBiasSummaryCategory {
  summary: string;
  urls: string[];
  article_count?: number;
  generated_at?: string;
  model_used?: string;
}

export interface IBiasSummary {
  political: Partial<Record<TPoliticalBias, IBiasSummaryCategory>>;
  geopolitical: Partial<Record<TGeopoliticalBias, IBiasSummaryCategory>>;
  socio_cultural: Partial<Record<TSocioCulturalBias, IBiasSummaryCategory>>;
}

export interface IInfo {
  story_url: string;
  total_sources: number;
  event_type: string;
  sources: ISource[];
  bias_summary: IBiasSummary;
  recommendations: string[];
}

export interface INewsArticle {
  _id: string;
  url: string;
  category: TCategory;
  published_time: string;
  source: string;
  source_logo: string;
  tab_name: TCategory;
  title: string;
  final_url: string;
  last_updated: string;
  article_image: string;
  scraped_at: string;
  content_extracted_at: string;
  disk_file_path: string;
  info: IInfo;
}
