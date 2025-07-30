import { Info } from "lucide-react";
import { cn, toBengaliNumber } from "@/utils";
import { BIAS_COLORS } from "@/constant";
import {
  TBiasKey,
  IBiasSummaryCategory,
  INewsArticle,
  CoverageDetailsProps,
} from "@/types";
import { FC } from "react";

const biasLabels: Record<
  "political" | "geopolitical" | "socio_cultural",
  Partial<Record<TBiasKey, string>>
> = {
  political: {
    AL: "আওয়ামী লীগ",
    BNP: "বিএনপি",
    "Centrist/Watchdog": "নিরপেক্ষ",
    Unknown: "অননুমেয়",
  },
  geopolitical: {
    "Pro-India": "ভারতপন্থী",
    "Anti-India": "ভারতবিরোধী",
    "Neutral/National Interest": "নিরপেক্ষ",
    Unknown: "অননুমেয়",
  },
  socio_cultural: {
    "Islamist/Conservative": "ইসলামপন্থী",
    Moderate: "মধ্যপন্থী",
    "Secular/Liberal": "ধর্মনিরপেক্ষ",
    Unknown: "অননুমেয়",
  },
};

const biasCategories = [
  {
    key: "political" as const,
    label: "রাজনৈতিক",
    keys: ["AL", "BNP", "Centrist/Watchdog"] as TBiasKey[],
  },
  {
    key: "geopolitical" as const,
    label: "ভৌগোলিক",
    keys: [
      "Pro-India",
      "Anti-India",
      "Neutral/National Interest",
    ] as TBiasKey[],
  },
  {
    key: "socio_cultural" as const,
    label: "সামাজিক-সাংস্কৃতিক",
    keys: [
      "Islamist/Conservative",
      "Moderate",
      "Secular/Liberal",
    ] as TBiasKey[],
  },
];

const normalizeBiasKey = (
  category: string,
  key?: TBiasKey
): TBiasKey | undefined => {
  if (!key) return undefined;
  if (key === "Unknown") {
    if (category === "political") return "Centrist/Watchdog";
    if (category === "geopolitical") return "Neutral/National Interest";
    if (category === "socio_cultural") return "Moderate";
  }
  return key;
};

const CoverageDetails: FC<CoverageDetailsProps> = ({ newsArticle }) => {
  const biasSummary = newsArticle?.info?.bias_summary;
  const totalSources = newsArticle?.info?.total_sources;

  const getDistribution = (
    category: "political" | "geopolitical" | "socio_cultural",
    keys: TBiasKey[]
  ) => {
    const categorySummary = biasSummary?.[category] || {};
    const counts: Record<TBiasKey, number> = {} as Record<TBiasKey, number>;

    keys?.forEach((k) => (counts[k] = 0));

    Object.entries(categorySummary).forEach(([key, val]) => {
      const normalizedKey = normalizeBiasKey(category, key as TBiasKey);
      if (normalizedKey && keys.includes(normalizedKey)) {
        const count = val?.article_count ?? 0;
        counts[normalizedKey] = (counts[normalizedKey] || 0) + count;
      }
    });

    return keys?.map((k) => ({ label: k, count: counts[k] || 0 }));
  };

  return (
    <div className="text-gray-800">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-bold">বিস্তারিত কভারেজ</h3>
        <Info className="text-gray-800" size={16} />
      </div>

      {biasCategories.map(({ key: categoryKey, label, keys }) => {
        const distribution = getDistribution(categoryKey, keys);
        const totalCount = distribution.reduce((sum, d) => sum + d.count, 0);

        const maxEntry = distribution.reduce(
          (max, curr) => (curr.count > max.count ? curr : max),
          distribution[0]
        );

        const dominantPercent =
          totalCount > 0 ? (maxEntry.count / totalCount) * 100 : 0;

        return (
          <div key={categoryKey} className="py-3 border-b-2">
            <div className="mb-2">
              <span className="font-semibold">{label}</span>
            </div>

            <div className="flex items-center justify-between">
              <span>মোট উৎস</span>
              <span className="font-bold text-xl">
                {toBengaliNumber(totalSources)}
              </span>
            </div>

            <div className="space-y-2 mt-2">
              {distribution
                .filter((d) => d.count > 0)
                .map(({ label: biasKey, count }) => (
                  <div
                    className="flex items-center justify-between"
                    key={biasKey}
                  >
                    <span>{biasLabels[categoryKey][biasKey]}</span>
                    <span className="font-semibold">
                      {toBengaliNumber(count)}
                    </span>
                  </div>
                ))}
            </div>

            <div className="flex items-center justify-between mt-1">
              <span className="text-base font-semibold">পক্ষপাত</span>
              <span
                className={cn("text-sm font-semibold mt-1")}
                style={{ color: BIAS_COLORS[maxEntry.label] || "text-black" }}
              >
                {toBengaliNumber(Number(dominantPercent?.toFixed(2)))}%{" "}
                {biasLabels[categoryKey][maxEntry.label]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CoverageDetails;
