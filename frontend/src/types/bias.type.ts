export type SpectrumKey = "political" | "geopolitical" | "socio_cultural";

export type PoliticalSpectrumValue =
  | "Leans Awami League"
  | "Centrist/Watchdog"
  | "Leans BNP"
  | "Pro-Awami League"
  | "Pro-BNP";

export type GeopoliticalSpectrumValue =
  | "Neutral/National Interest"
  | "Pro-India"
  | "Anti-India";

export type SocioCulturalSpectrumValue =
  | "Secular/Liberal"
  | "Moderate"
  | "Islamist/Conservative";

export type SpectrumValue =
  | PoliticalSpectrumValue
  | GeopoliticalSpectrumValue
  | SocioCulturalSpectrumValue;

export interface SpectrumItem {
  key: SpectrumKey;
  label: string;
}

export type SpectrumValuesMap = {
  political: PoliticalSpectrumValue[];
  geopolitical: GeopoliticalSpectrumValue[];
  socio_cultural: SocioCulturalSpectrumValue[];
};

export interface BiasLabel {
  label: SpectrumValue;
}
export interface Bias {
  political?: BiasLabel;
  geopolitical?: BiasLabel;
  socio_cultural?: BiasLabel;
  [key: string]: BiasLabel | undefined;
}
export interface NewspaperMeta {
  url: string;
  name: string;
  bias: Bias;
}
export interface MatchedSource {
  url: string;
  hostname: string;
  name: string;
  bias: Bias;
}
