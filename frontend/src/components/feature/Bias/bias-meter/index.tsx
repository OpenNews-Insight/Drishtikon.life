import {
  BIAS_COLORS,
  BIAS_LABEL_BN,
  CATEGORY_LABELS,
  GEOPOLITICAL_OPTIONS,
  POLITICAL_OPTIONS,
  SOCIAL_CULTURAL_OPTIONS,
} from "@/constant";
import { ISource } from "@/types";
import { toBengaliNumber } from "@/utils";
import BiasBar from "@/components/feature/Bias/bias-bar/index";
interface DistributionItem {
  label: string;
  count: number;
}

const BiasMeter: React.FC<{ sources: ISource[]; isFeaturedCard: boolean }> = ({
  sources,
  isFeaturedCard,
}) => {
  const total = sources?.length;
  if (!total) return null;

  const getDistribution = <T extends string>(
    sources: ISource[],
    category: "political" | "geopolitical" | "socio_cultural",
    options: T[]
  ): {
    distribution: { label: T; count: number }[];
    untracked: number;
  } => {
    const counts: Record<string, number> = {};
    let untracked = 0;

    for (const source of sources) {
      const value = source.bias_label?.[category];
      if (value && options.includes(value as T)) {
        counts[value] = (counts[value] || 0) + 1;
      } else {
        untracked++;
      }
    }

    const distribution = options.map((option) => ({
      label: option,
      count: counts[option] || 0,
    }));

    return { distribution, untracked };
  };

  const political = getDistribution(sources, "political", POLITICAL_OPTIONS);
  const geopolitical = getDistribution(
    sources,
    "geopolitical",
    GEOPOLITICAL_OPTIONS
  );

  const socioCultural = getDistribution(
    sources,
    "socio_cultural",
    SOCIAL_CULTURAL_OPTIONS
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
      {categories.map(({ name, label, distribution, untracked }) => {
        // Calculate total count
        const total = distribution.reduce((sum, d) => sum + d.count, 0);

        // Find the max entry
        const maxEntry = distribution.reduce(
          (max, curr) => (curr.count > max.count ? curr : max),
          distribution[0] // Initialize with first element instead of { count: -Infinity }
        );

        // Calculate max percentage
        const maxPercent =
          total > 0 ? Number(((maxEntry.count / total) * 100).toFixed(1)) : 0;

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
                    .map(
                      (d) =>
                        `${
                          BIAS_LABEL_BN[d.label] || d.label
                        }: ${toBengaliNumber(d.count)}`
                    )
                    .join(", ")}
                  {untracked > 0 && (
                    <span className="ml-2 text-gray-400">
                      ({BIAS_LABEL_BN.untracked}: {toBengaliNumber(untracked)})
                    </span>
                  )}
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
