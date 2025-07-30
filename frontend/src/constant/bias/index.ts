import {
  TPoliticalBias,
  TGeopoliticalBias,
  TSocioCulturalBias,
  TSpectrumKey,
  TBiasKey,
} from "@/types";

export const BIAS_COLORS: Record<TBiasKey, string> = {
  AL: "#802727",
  BNP: "#204986",
  "Centrist/Watchdog": "#9ca3af",
  "Pro-India": "#a21caf",
  "Anti-India": "#16a34a",
  "Neutral/National Interest": "#9ca3af",
  "Islamist/Conservative": "#0ea5e9",
  "Secular/Liberal": "#f59e42",
  Moderate: "#9ca3af",
  Unknown: "#e5e7eb",
};

export const BIAS_LABEL_BN: Record<TBiasKey, string> = {
  AL: "আওয়ামী লীগ",
  BNP: "বিএনপি",
  "Centrist/Watchdog": "নিরপেক্ষ",
  "Pro-India": "ভারতপন্থী",
  "Anti-India": "ভারতবিরোধী",
  "Neutral/National Interest": "নিরপেক্ষ",
  "Secular/Liberal": "ধর্মনিরপেক্ষ",
  "Islamist/Conservative": "ইসলামপন্থী",
  Moderate: "মধ্যপন্থী",
  Unknown: "অননুমেয়",
};


// ['Centrist/Watchdog',
//   'Leans Awami League',
//   'Leans BNP',
//   'Pro-Awami League',
//   'Pro-BNP']   :Political

// [ 'Anti-India', 'Neutral/National Interest', 'Pro-India' ]  geo Political

// [ 'Islamist/Conservative', 'Moderate', 'Secular/Liberal' ]   






export const POLITICAL_OPTIONS: TPoliticalBias[] = [
  "BNP",
  "Centrist/Watchdog",
  "AL",
];

export const GEOPOLITICAL_OPTIONS: TGeopoliticalBias[] = [
  "Anti-India",
  "Neutral/National Interest",
  "Pro-India",
];
export const SOCIAL_CULTURAL_OPTIONS: TSocioCulturalBias[] = [
  "Islamist/Conservative",
  "Moderate",
  "Secular/Liberal",
];

export const CATEGORY_LABELS: Record<TSpectrumKey, string> = {
  political: "রাজনৈতিক",
  geopolitical: "ভৌগোলিক",
  socio_cultural: "সামাজিক-সাংস্কৃতিক",
};

export const BIAS_CATEGORIES: TSpectrumKey[] = [
  "political",
  "geopolitical",
  "socio_cultural",
];
