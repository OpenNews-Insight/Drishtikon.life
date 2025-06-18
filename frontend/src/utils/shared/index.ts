import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import newspaperMetadata from "@/constant/newspaper-metadata/newspaperMetadata.json";

export const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w-]+/g, "") // Remove all non-word chars
    .replace(/--+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
};

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

/**
 * Get newspaper metadata by newspaper name
 * @param {string} newspaperName - Name of the newspaper
 * @returns {object|null} Newspaper metadata or null if not found
 */
export const getNewspaperMetadata = (newspaperName) => {
  return newspaperMetadata[newspaperName] || null;
};

/**
 * Get news articles filtered by bias type
 * @param {Array} articles - Array of news articles
 * @param {string} biasType - Type of bias ('left', 'center', 'right', 'all')
 * @returns {Array} Filtered articles with enriched metadata
 */
export const getNewsByBias = (articles, biasType = "all") => {
  // First, enrich articles with newspaper metadata
  const enrichedArticles = articles.map((article) => {
    const metadata = getNewspaperMetadata(article.newspaper);
    return {
      ...article,
      bias: metadata?.bias || "unknown",
      logo: metadata?.logo || "",
      location: metadata?.newspaper_location || metadata?.location || "Unknown",
      website: metadata?.website || "",
    };
  });

  // Filter by bias type
  if (biasType === "all") {
    return enrichedArticles;
  }

  return enrichedArticles.filter((article) => article.bias === biasType);
};

/**
 * Get bias distribution statistics
 * @param {Array} articles - Array of news articles
 * @returns {object} Bias distribution with counts and percentages
 */
export const getBiasDistribution = (articles) => {
  const enrichedArticles = articles.map((article) => ({
    ...article,
    bias: getNewspaperMetadata(article.newspaper)?.bias || "unknown",
  }));

  const biasCount = enrichedArticles.reduce((acc, article) => {
    acc[article.bias] = (acc[article.bias] || 0) + 1;
    return acc;
  }, {});

  const total = enrichedArticles.length;

  return {
    left: {
      count: biasCount.left || 0,
      percentage:
        total > 0 ? Math.round(((biasCount.left || 0) / total) * 100) : 0,
    },
    center: {
      count: biasCount.center || 0,
      percentage:
        total > 0 ? Math.round(((biasCount.center || 0) / total) * 100) : 0,
    },
    right: {
      count: biasCount.right || 0,
      percentage:
        total > 0 ? Math.round(((biasCount.right || 0) / total) * 100) : 0,
    },
    unknown: {
      count: biasCount.unknown || 0,
      percentage:
        total > 0 ? Math.round(((biasCount.unknown || 0) / total) * 100) : 0,
    },
    total,
  };
};

/**
 * Get bias color for UI styling
 * @param {string} bias - Bias type
 * @returns {string} Tailwind CSS color class
 */
export const getBiasColor = (bias) => {
  switch (bias) {
    case "left":
      return "bg-blue-500";
    case "center":
      return "bg-gray-400";
    case "right":
      return "bg-red-500";
    default:
      return "bg-gray-300";
  }
};

/**
 * Get bias text color for UI styling
 * @param {string} bias - Bias type
 * @returns {string} Tailwind CSS text color class
 */
export const getBiasTextColor = (bias) => {
  switch (bias) {
    case "left":
      return "text-blue-600";
    case "center":
      return "text-gray-600";
    case "right":
      return "text-red-600";
    default:
      return "text-gray-500";
  }
};
