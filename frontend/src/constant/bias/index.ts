import {
  SpectrumValuesMap,
  SpectrumItem,
  PoliticalBias,
  GeopoliticalBias,
  SocioCulturalBias,
} from "@/types";

export const SPECTRUMS: readonly SpectrumItem[] = [
  { key: "political", label: "রাজনৈতিক" },
  { key: "geopolitical", label: "ভূ-রাজনৈতিক" },
  { key: "socio_cultural", label: "সামাজিক-সাংস্কৃতিক" },
] as const;

export const SPECTRUM_VALUES: Readonly<SpectrumValuesMap> = {
  political: [
    "Leans Awami League",
    "Centrist/Watchdog",
    "Leans BNP",
    "Pro-Awami League",
    "Pro-BNP",
  ],
  geopolitical: ["Neutral/National Interest", "Pro-India", "Anti-India"],
  socio_cultural: ["Secular/Liberal", "Moderate", "Islamist/Conservative"],
} as const;

export const biasColors: Record<string, string> = {
  AL: "#802727",
  BNP: "#204986",
  Neutral: "#9ca3af",
  India: "#a21caf",
  AntiIndia: "#16a34a",
  Islamic: "#0ea5e9",
  Secular: "#f59e42",
  untracked: "#e5e7eb",
};

export const biasLabelBn: Record<string, string> = {
  AL: "আওয়ামী লীগ",
  BNP: "বিএনপি",
  Neutral: "নিরপেক্ষ",
  India: "ভারতপন্থী",
  AntiIndia: "ভারতবিরোধী",
  Secular: "ধর্মনিরপেক্ষ",
  Islamic: "ইসলামপন্থী",
  untracked: "অননুমেয়",
};
export const politicalOptions: PoliticalBias[] = ["BNP", "Neutral", "AL"];

export const geopoliticalOptions: GeopoliticalBias[] = [
  "AntiIndia",
  "Neutral",
  "India",
];
export const socioCulturalOptions: SocioCulturalBias[] = [
  "Secular",
  "Neutral",
  "Islamic",
];
export const categoryLabelBn: Record<string, string> = {
  Political: "রাজনৈতিক",
  Geopolitical: "ভৌগোলিক",
  "Socio-cultural": "সামাজিক-সাংস্কৃতিক",
};
