import {
  TPoliticalBias,
  TGeopoliticalBias,
  TSocioCulturalBias,
  TSpectrumKey,
  TBiasKey,
} from "@/types";

export const BIAS_COLORS: Record<TBiasKey | "untracked", string> = {
  AL: "#802727",
  BNP: "#204986",
  Neutral: "#9ca3af",
  India: "#a21caf",
  AntiIndia: "#16a34a",
  Islamic: "#0ea5e9",
  Secular: "#f59e42",
  untracked: "#e5e7eb",
};

export const BIAS_LABEL_BN: Record<TBiasKey | "untracked", string> = {
  AL: "আওয়ামী লীগ",
  BNP: "বিএনপি",
  Neutral: "নিরপেক্ষ",
  India: "ভারতপন্থী",
  AntiIndia: "ভারতবিরোধী",
  Secular: "ধর্মনিরপেক্ষ",
  Islamic: "ইসলামপন্থী",
  untracked: "অননুমেয়",
};
export const POLITICAL_OPTIONS: TPoliticalBias[] = ["BNP", "Neutral", "AL"];

export const GEOPOLITICAL_OPTIONS: TGeopoliticalBias[] = [
  "AntiIndia",
  "Neutral",
  "India",
];
export const SOCIAL_CULTURAL_OPTIONS: TSocioCulturalBias[] = [
  "Secular",
  "Neutral",
  "Islamic",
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
