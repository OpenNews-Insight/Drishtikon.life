import { PoliticalBias } from "@/types";

export const biasColors: Record<PoliticalBias, string> = {
  awami: "bg-green-500",
  bnp: "bg-red-500",
  jamat: "bg-blue-500",
  jashod: "bg-yellow-500",
  niropekkho: "bg-gray-500",
  secular: "bg-purple-500",
};

export const biasLabels: Record<PoliticalBias, string> = {
  awami: "আওয়ামী লীগ",
  bnp: "বিএনপি",
  jamat: "জামায়াত",
  jashod: "জাসদ",
  niropekkho: "নিরপেক্ষ",
  secular: "ধর্মনিরপেক্ষ",
};
