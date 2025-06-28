import { TTopicCategory } from "@/types";

export const categoryLabels: Record<TTopicCategory, string> = {
  all: "হোম",
  ব্যবসায়: "ব্যবসায়",
  বিশ্ব: "বিশ্ব",
  বিনোদন: "বিনোদন",
  বাংলাদেশ: "বাংলাদেশ",
  খেলাধূলা: "খেলাধূলা",
};

export const categoryColors: Record<TTopicCategory, string> = {
  all: "bg-blue-50 text-blue-700 border border-blue-200",
  // "bg-green-50 text-green-700 border border-green-200",
  // হোম: "bg-purple-50 text-purple-700 border border-purple-200",
  ব্যবসায়: "bg-purple-50 text-purple-700 border border-purple-200",
  খেলাধূলা: "bg-orange-50 text-orange-700 border border-orange-200",
  বিনোদন: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  বাংলাদেশ: "bg-pink-50 text-pink-700 border border-pink-200",
  বিশ্ব: "bg-teal-50 text-teal-700 border border-teal-200",
};
