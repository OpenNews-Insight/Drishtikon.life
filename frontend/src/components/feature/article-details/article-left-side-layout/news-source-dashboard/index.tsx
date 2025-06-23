import { FC, useState, useMemo } from "react";
import { cn } from "@/utils";
import {
  INewsSourceDashboardProps,
  ISource,
  TSpectrumKey,
  TBiasKey,
} from "@/types";
import { BIAS_CATEGORIES, BIAS_LABEL_BN, CATEGORY_LABELS } from "@/constant";
import MarkDown from "@/components/ui/MarkDown";

const NewsSourceDashboard: FC<INewsSourceDashboardProps> = ({ sources }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<TSpectrumKey>("political");
  const [activeTab, setActiveTab] = useState(0);

  const biasGroups = useMemo(() => {
    const groups: Record<string, ISource[]> = {};
    sources.forEach((src) => {
      const key = src.bias_label?.[selectedCategory];
      if (key) {
        if (!groups[key]) groups[key] = [];
        groups[key].push(src);
      }
    });
    return groups;
  }, [sources, selectedCategory]);

  const tabs = Object.entries(biasGroups)
    .filter(
      ([key, group]) =>
        key &&
        key !== "unknown" &&
        group.some((src) => src.summary && src.summary.trim() !== "")
    )
    .map(([key, group]) => ({
      key,
      label: BIAS_LABEL_BN[key as TBiasKey] || key,
      summary: group[0].summary,
      group,
      count: group.length,
    }));

  const sokolTab = {
    key: "sokol",
    label: "সব",
    summary: "",
    group: sources,
    count: sources.length,
  };

  const allTabs = [sokolTab, ...tabs];

  if (activeTab >= allTabs.length && allTabs.length > 0) setActiveTab(0);

  const currentTab = allTabs[activeTab];

  return (
    <div className="w-full">
      <div className="flex justify-between mb-4">
        {/* Tabs */}
        <div className="w-full flex items-center gap-6">
          <ul className="flex flex-wrap bg-gray-200 w-max rounded-sm p-1.5 shadow-sm">
            {allTabs.map((tab, idx) => (
              <li
                key={tab.key}
                className={cn(
                  `border-black border-r-2`,
                  idx === allTabs.length - 1 && "border-r-0"
                )}
              >
                <button
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    "mx-2 inline-block py-1.5 px-4 text-sm font-medium text-center rounded-sm transition-all duration-200 hover:text-white hover:bg-blue-600/80",
                    activeTab === idx &&
                      "bg-blue-600 text-white shadow-md transform scale-105"
                  )}
                >
                  {tab.label}
                  <span className="ml-1 text-xs ">({tab.count})</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <select
          className="focus:outline-none rounded px-3 py-1 text-sm pe-5"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value as TSpectrumKey);
            setActiveTab(0);
          }}
        >
          {BIAS_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* Tab Content */}
      <div className="pt-6 bg-white border-gray-200">
        <div className="text-lg text-foreground leading-relaxed space-y-4">
          {/* List of sources for this tab */}
          {currentTab.group.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 text-base">
                {currentTab.label} সম্পর্কিত উৎসসমূহ:
              </h4>
              <ul className="space-y-2">
                {currentTab.group.map((src, i) => (
                  <li key={i} className="border-b pb-2">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {src.title}
                    </a>
                    {src?.summary && (
                      <div className="text-xs text-gray-600 mt-1 leading-relaxed line-clamp-3">
                        <MarkDown string={src.summary} />
                      </div>
                    )}
                    {/* Read Full Article in Bangla */}
                    <div className="mt-1.5 underline flex justify-end">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        সম্পূর্ণ প্রতিবেদন পড়ুন
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsSourceDashboard;
