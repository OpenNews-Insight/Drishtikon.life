import { useState, FC } from "react";
import {
  BIAS_COLORS,
  BIAS_LABEL_BN,
  CATEGORY_LABELS,
  POLITICAL_OPTIONS,
  GEOPOLITICAL_OPTIONS,
  SOCIAL_CULTURAL_OPTIONS,
} from "@/constant";
import { IBiasSummaryCategory, INewsArticle, TBiasKey } from "@/types";
import { toBengaliNumber } from "@/utils";
import BiasBar from "@/components/feature/Bias/bias-bar/index";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Expand, Minimize2 } from "lucide-react";

const CATEGORY_KEYS = ["political", "geopolitical", "socio_cultural"];
type CategoryKey = (typeof CATEGORY_KEYS)[number];

const CATEGORY_OPTIONS_MAP: Record<CategoryKey, TBiasKey[]> = {
  political: POLITICAL_OPTIONS,
  geopolitical: GEOPOLITICAL_OPTIONS,
  socio_cultural: SOCIAL_CULTURAL_OPTIONS,
};

/** Normalizes raw bias keys, replacing "Unknown" with a domain-meaningful label by category. */
const normalizeBiasKey = (category: CategoryKey, key: TBiasKey): TBiasKey => {
  if (key === "Unknown") {
    if (category === "political") return "Centrist/Watchdog";
    if (category === "geopolitical") return "Neutral/National Interest";
    if (category === "socio_cultural") return "Moderate";
  }
  return key;
};

/** Produces an array of {label, count} for a bias summary, normalized by the above method. */
const getDistribution = <T extends string>(
  biasSummaryCategory: Partial<Record<T, IBiasSummaryCategory>>,
  options: T[],
  category: CategoryKey
): { distribution: { label: T; count: number }[] } => {
  const counts: Record<string, number> = {};
  for (const key in biasSummaryCategory) {
    const normalizedKey = normalizeBiasKey(category, key as TBiasKey);
    if (options.includes(normalizedKey as T)) {
      const count =
        biasSummaryCategory[key]?.article_count ??
        biasSummaryCategory[key]?.urls?.length ??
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

/** True if all bias bars are 100% in a single label; starts minimized in that case */
const shouldStartMinimized = (newsArticle: INewsArticle): boolean => {
  const distList = [
    getDistribution(
      newsArticle?.info?.bias_summary?.political || {},
      POLITICAL_OPTIONS,
      "political"
    ).distribution,
    getDistribution(
      newsArticle?.info?.bias_summary?.geopolitical || {},
      GEOPOLITICAL_OPTIONS,
      "geopolitical"
    ).distribution,
    getDistribution(
      newsArticle?.info?.bias_summary?.socio_cultural || {},
      SOCIAL_CULTURAL_OPTIONS,
      "socio_cultural"
    ).distribution,
  ];
  // If all bars have one label taking all the count, returns true
  return distList.every((dist) => {
    const total = dist.reduce((s, d) => s + d.count, 0);
    return dist.some((d) => d.count === total);
  });
};

/** Renders a single bias bar/row */
const renderBiasBarRow = ({
  name,
  label,
  distribution,
  isFeaturedCard,
}: {
  name: string;
  label: string;
  distribution: { label: string; count: number }[];
  isFeaturedCard: boolean;
}) => {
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
    <div key={name} className="mb-2">
      <div className="flex justify-between gap-x-4 gap-y-2 flex-wrap text-xs mb-1">
        <span className="text-sm">
          {label}:
          {distribution.length > 0 && !!maxPercent && (
            <span
              className="ml-2 text-sm"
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
                  `${BIAS_LABEL_BN[d.label] || d.label}: ${toBengaliNumber(
                    d.count
                  )}`
              )
              .join(", ")}
          </span>
        )}
      </div>
      <BiasBar distribution={distribution} />
    </div>
  );
};

/** Renders the minimized view (single bias bar, filtered by selects) */
const renderMinimizedBar = (
  categories: {
    key: CategoryKey;
    label: string;
    distribution: { label: string; count: number }[];
  }[],
  selectedCategory: CategoryKey,
  selectedKey: TBiasKey | "all"
) => {
  const catObj = categories.find((c) => c.key === selectedCategory);
  if (!catObj) return null;
  const { distribution } = catObj;

  // Show all bins unless user selects a specific label
  const filteredDist =
    selectedKey === "all"
      ? distribution.filter((d) => d.count > 0)
      : distribution.filter((d) => d.label === selectedKey);

  const total = filteredDist.reduce((s, d) => s + d.count, 0);
  // For display, always show the dominant label percent
  const maxEntry = filteredDist.reduce(
    (max, curr) => (curr.count > max.count ? curr : max),
    filteredDist[0]
  );
  const maxPercent =
    total > 0 ? Number(((maxEntry?.count / total) * 100).toFixed(1)) : 0;

  return (
    <div className="mb-2 border rounded">
      <div className="flex items-center py-2 px-2 justify-between">
        <span className="text-sm">
          {catObj.label}
          {filteredDist.length > 0 && !!maxPercent && (
            <span
              className="ml-2 text-sm"
              style={{ color: BIAS_COLORS[maxEntry?.label] }}
            >
              {BIAS_LABEL_BN[maxEntry?.label] || maxEntry?.label}(
              {toBengaliNumber(maxPercent)}%)
            </span>
          )}
        </span>
      </div>
      <div className="p-2">
        <BiasBar distribution={filteredDist} />
      </div>
    </div>
  );
};

const BiasMeter: FC<{
  newsArticle: INewsArticle;
  isFeaturedCard: boolean;
}> = ({ newsArticle, isFeaturedCard }) => {
  const [expanded, setExpanded] = useState(!shouldStartMinimized(newsArticle));
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryKey>("political");
  const [selectedKey, setSelectedKey] = useState<TBiasKey | "all">("all");

  if (!newsArticle?.info?.total_sources || !newsArticle?.info?.bias_summary)
    return null;

  // Collect all major categories for rendering
  const categories = [
    {
      key: "political" as CategoryKey,
      name: "Political",
      label: CATEGORY_LABELS["political"],
      ...getDistribution(
        newsArticle.info.bias_summary.political || {},
        POLITICAL_OPTIONS,
        "political"
      ),
    },
    {
      key: "geopolitical" as CategoryKey,
      name: "Geopolitical",
      label: CATEGORY_LABELS["geopolitical"],
      ...getDistribution(
        newsArticle.info.bias_summary.geopolitical || {},
        GEOPOLITICAL_OPTIONS,
        "geopolitical"
      ),
    },
    {
      key: "socio_cultural" as CategoryKey,
      name: "Socio-cultural",
      label: CATEGORY_LABELS["socio_cultural"],
      ...getDistribution(
        newsArticle.info.bias_summary.socio_cultural || {},
        SOCIAL_CULTURAL_OPTIONS,
        "socio_cultural"
      ),
    },
  ];

  const keyOptions = CATEGORY_OPTIONS_MAP[selectedCategory];

  /** Specialized render for selects, based on featured card status */
  const renderSelects = () => {
    if (isFeaturedCard) {
      // Both dropdowns always visible
      return (
        <>
          <Select
            value={selectedCategory}
            onValueChange={(val) => {
              setSelectedCategory(val as CategoryKey);
              setSelectedKey("all");
            }}
          >
            <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[180px] bg-gray-200">
              <SelectValue placeholder="পক্ষপাত নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_KEYS.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={selectedKey}
            onValueChange={(val) => setSelectedKey(val as TBiasKey | "all")}
          >
            <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[150px] bg-gray-200">
              <SelectValue placeholder="বিকল্প নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem key="all" value="all">
                সবগুলো দেখুন
              </SelectItem>
              {keyOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {BIAS_LABEL_BN[option] || option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      );
    } else {
      // Progressive, space-saving: show label dropdown, then key dropdown after a selection
      return (
        <>
          <Select
            value={selectedCategory}
            onValueChange={(val) => {
              setSelectedCategory(val as CategoryKey);
              setSelectedKey("all");
            }}
          >
            <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[180px] bg-gray-200">
              <SelectValue placeholder="পক্ষপাত নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_KEYS.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedCategory !== "political" && (
            <Select
              value={selectedKey}
              onValueChange={(val) => setSelectedKey(val as TBiasKey | "all")}
            >
              <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[150px] bg-gray-200">
                <SelectValue placeholder="বিকল্প নির্বাচন করুন" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key="all" value="all">
                  সবগুলো দেখুন
                </SelectItem>
                {keyOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {BIAS_LABEL_BN[option] || option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </>
      );
    }
  };

  return (
    <>
      <div className="w-full flex justify-between items-center gap-2 my-3">
        <h1 className="text-lg font-semibold mb-2 text-foreground">পক্ষপাত</h1>
        <button
          type="button"
          className="p-1 text-xs rounded border border-muted-foreground transition"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((prev) => !prev);
          }}
          aria-label={expanded ? "সংক্ষিপ্ত করুন" : "বিস্তারিত দেখুন"}
        >
          {expanded ? (
            <Minimize2 className="w-4 h-4" />
          ) : (
            <Expand className="w-4 h-4" />
          )}
        </button>
      </div>

      {expanded ? (
        <div className="space-y-4 mb-4 relative">
          {categories.map((cat) =>
            renderBiasBarRow({
              ...cat,
              isFeaturedCard,
            })
          )}
        </div>
      ) : (
        <div className="space-y-4 mb-4 border rounded bg-background/95 shadow p-4">
          <div className="flex flex-wrap items-center gap-4 justify-end mb-2">
            {renderSelects()}
          </div>
          {renderMinimizedBar(categories, selectedCategory, selectedKey)}
        </div>
      )}
    </>
  );
};

export default BiasMeter;
