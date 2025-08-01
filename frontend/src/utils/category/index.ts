import { TTopicCategory } from "@/types";

export const categoryLabels: Record<TTopicCategory, string> = {
  all: "হোম",
  business: "ব্যবসায়",
  world: "বিশ্ব",
  entertainment: "বিনোদন",
  bangladesh: "বাংলাদেশ",
  sports: "খেলাধূলা",
};

export const categoryColors: Record<TTopicCategory, string> = {
  all: "bg-blue-50 text-blue-700 border border-blue-200",
  business: "bg-purple-50 text-purple-700 border border-purple-200",
  sports: "bg-orange-50 text-orange-700 border border-orange-200",
  entertainment: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  bangladesh: "bg-pink-50 text-pink-700 border border-pink-200",
  world: "bg-teal-50 text-teal-700 border border-teal-200",
};
