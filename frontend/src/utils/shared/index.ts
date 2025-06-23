import { newspaperMetadata } from "@/constant/newspaper-metadata/old-static";
import { NewspaperMeta } from "@/types";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "") // Allow all Unicode letters/numbers and dash
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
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
/**
 * Get formatted Bengali DateTime for UI styling
 * @param {Date | string} isoString - isoString time
 * @returns {string} formatBengaliDateTime
 */
export const formatBengaliDateTime = (isoString?: Date | string) => {
  const now = isoString ? new Date(isoString) : new Date();
  const dayName = now.toLocaleDateString("bn-BD", { weekday: "long" });
  const dayNumber = now.toLocaleDateString("bn-BD", { day: "numeric" });
  const monthName = now.toLocaleDateString("bn-BD", { month: "long" });
  const yearNumber = now.toLocaleDateString("bn-BD", { year: "numeric" });

  // Helper to convert English digits to Bengali
  const toBengaliDigits = (str) =>
    String(str).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  let formattedDate = `${dayName} ${dayNumber} ${monthName}, ${yearNumber}`;

  // If isoString is provided, include time
  if (isoString) {
    const hour = toBengaliDigits(now.getHours().toString().padStart(2, "0"));
    const minute = toBengaliDigits(
      now.getMinutes().toString().padStart(2, "0")
    );
    formattedDate += `, ${hour}:${minute}`;
  }

  return formattedDate;
};

/**
 * Extracts the hostname (without 'www.') from a URL string.
 * @param url - The URL string to extract the hostname from.
 * @returns The hostname without 'www.' prefix, or null if invalid.
 */
export const getHostname = (url: string): string | null => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
};

/**
 * Finds the bias metadata entry for a given hostname.
 * @param hostname - The hostname to search for (without 'www.').
 * @param biasArray - The array of newspaper metadata.
 * @returns The matching NewspaperMeta object, or undefined if not found.
 */
export const findBiasByHostname = (
  hostname: string | null,
  biasArray: NewspaperMeta[]
): NewspaperMeta | undefined => {
  if (!hostname) return undefined;
  if (!Array.isArray(biasArray)) {
    console.error("Expected array but got:", biasArray);
    return undefined;
  }
  return biasArray.find((item) => getHostname(item.url) === hostname);
};

/**
 * Converts an Arabic numeral (Western digits) to its Bengali numeral representation.
 *
 * @param {number} num - The number to convert to Bengali numerals.
 * @returns {string} The input number represented using Bengali digits.
 *
 * @example
 * toBengaliNumber(123); // returns "১২৩"
 * toBengaliNumber(2025); // returns "২০২৫"
 *
 * // Handles negative numbers and decimals as well:
 * toBengaliNumber(-98.7); // returns "-৯৮.৭"
 */

export const toBengaliNumber = (num: number) => {
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num
    .toString()
    .split("")
    .map((digit) => (/\d/.test(digit) ? bengaliDigits[parseInt(digit)] : digit))
    .join("");
};
