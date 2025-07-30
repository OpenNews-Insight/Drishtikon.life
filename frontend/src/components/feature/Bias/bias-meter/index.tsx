import {
  BIAS_COLORS,
  BIAS_LABEL_BN,
  CATEGORY_LABELS,
  GEOPOLITICAL_OPTIONS,
  POLITICAL_OPTIONS,
  SOCIAL_CULTURAL_OPTIONS,
} from "@/constant";
import { IBiasSummaryCategory, INewsArticle, ISource, TBiasKey } from "@/types";
import { toBengaliNumber } from "@/utils";
import BiasBar from "@/components/feature/Bias/bias-bar/index";
import { FC } from "react";

const BiasMeter: FC<{
  newsArticle: INewsArticle;
  isFeaturedCard: boolean;
}> = ({ newsArticle, isFeaturedCard }) => {
  const totalSources = newsArticle?.info?.total_sources;

  if (!totalSources) return null;

  const normalizeBiasKey = (
    category: "political" | "geopolitical" | "socio_cultural",
    key: TBiasKey
  ): TBiasKey => {
    if (key === "Unknown") {
      if (category === "political") return "Centrist/Watchdog";
      if (category === "geopolitical") return "Neutral/National Interest";
      if (category === "socio_cultural") return "Moderate";
    }
    return key;
  };

  const getDistribution = <T extends string>(
    biasSummaryCategory: Partial<Record<T, IBiasSummaryCategory>>,
    options: T[],
    category: "political" | "geopolitical" | "socio_cultural"
  ): {
    distribution: { label: T; count: number }[];
  } => {
    const counts: Record<string, number> = {};

    for (const key in biasSummaryCategory) {
      const normalizedKey = normalizeBiasKey(category, key as TBiasKey);
      if (options.includes(normalizedKey as T)) {
        const count =
          biasSummaryCategory[key]?.article_count ??
          biasSummaryCategory[key]?.urls.length ??
          0;
        counts[normalizedKey] = (counts[normalizedKey] || 0) + count;
      }
    }
    const distribution = options.map((option) => ({
      label: option,
      count: counts[option] || 0,
    }));

    return { distribution };
  };

  const political = getDistribution(
    newsArticle?.info?.bias_summary?.political || {},
    POLITICAL_OPTIONS,
    "political"
  );

  const geopolitical = getDistribution(
    newsArticle?.info?.bias_summary?.geopolitical || {},
    GEOPOLITICAL_OPTIONS,
    "geopolitical"
  );

  const socioCultural = getDistribution(
    newsArticle?.info?.bias_summary?.socio_cultural || {},
    SOCIAL_CULTURAL_OPTIONS,
    "socio_cultural"
  );

  const categories = [
    { name: "Political", label: CATEGORY_LABELS["political"], ...political },
    {
      name: "Geopolitical",
      label: CATEGORY_LABELS["geopolitical"],
      ...geopolitical,
    },
    {
      name: "Socio-cultural",
      label: CATEGORY_LABELS["socio_cultural"],
      ...socioCultural,
    },
  ];

  return (
    <div className="space-y-4 mb-4">
      {categories.map(({ name, label, distribution }) => {
        const totalSources = distribution.reduce((sum, d) => sum + d.count, 0);

        const maxEntry = distribution.reduce(
          (max, curr) => (curr.count > max.count ? curr : max),
          distribution[0]
        );

        const maxPercent =
          totalSources > 0
            ? Number(((maxEntry.count / totalSources) * 100).toFixed(1))
            : 0;

        return (
          <div key={name}>
            <div className="flex justify-between gap-x-4 gap-y-2 flex-wrap text-xs mb-1">
              <span className="text-sm">
                {label}:
                {distribution.length > 0 && !!maxPercent && (
                  <span
                    className={`ml-2 text-sm`}
                    style={{ color: BIAS_COLORS[maxEntry?.label] }}
                  >
                    {BIAS_LABEL_BN[maxEntry?.label] || maxEntry?.label}(
                    {toBengaliNumber(maxPercent)}%)
                  </span>
                )}
              </span>
              {isFeaturedCard && (
                <span>
                  {distribution
                    ?.filter((d) => d.count > 0)
                    ?.map(
                      (d) =>
                        `${
                          BIAS_LABEL_BN[d.label] || d.label
                        }: ${toBengaliNumber(d.count)}`
                    )
                    .join(", ")}
                </span>
              )}
            </div>
            <BiasBar distribution={distribution} />
          </div>
        );
      })}
    </div>
  );
};

export default BiasMeter;
