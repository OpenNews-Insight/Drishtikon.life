import { TopicCategory } from "@/types";

export const categoryLabels: Record<TopicCategory, string> = {
  technology: "Tech & Science",
  science: "Science",
  world: "World",
  business: "Finance",
  health: "Health",
  entertainment: "Arts & Entertainment",
  bengali: "বাংলা",
};

export const categoryColors: Record<TopicCategory, string> = {
  technology: "bg-blue-50 text-blue-700 border border-blue-200",
  science: "bg-purple-50 text-purple-700 border border-purple-200",
  world: "bg-green-50 text-green-700 border border-green-200",
  business: "bg-orange-50 text-orange-700 border border-orange-200",
  health: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  entertainment: "bg-pink-50 text-pink-700 border border-pink-200",
  bengali: "bg-teal-50 text-teal-700 border border-teal-200",
};
