import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/[._\s]+/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}-]+/gu, "") // Allow letters, marks, numbers, dash
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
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
 * Converts an  numeral (Western digits) to its Bengali numeral representation.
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

// Export domain utilities
export * from "./domain-utils";
