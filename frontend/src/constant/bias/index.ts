import { SpectrumValuesMap, SpectrumItem } from "@/types";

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
