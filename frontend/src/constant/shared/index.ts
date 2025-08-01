import { TTopicCategory } from "@/types";

export const allCategories: TTopicCategory[] = [
  "all",
  "bangladesh",
  "world",
  "sports",
  "business",
  "entertainment",
];

export const LANGUAGES = [
  { value: "bn", label: "বাংলা" },
  { value: "en", label: "English" },
];

export const BASE_API_URL =
  import.meta.env.VITE_APP_BASE_URL ?? "http://localhost:3031";
