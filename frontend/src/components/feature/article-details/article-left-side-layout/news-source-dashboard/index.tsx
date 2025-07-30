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
import { Link } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const NewsSourceDashboard: FC<INewsSourceDashboardProps> = ({ sources }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<TSpectrumKey>("political");
  const [activeTab, setActiveTab] = useState(0);

  const normalizeBiasKey = (
    category: "political" | "geopolitical" | "socio_cultural",
    key: string
  ): string => {
    if (category === "political") {
      const alVariants = ["Pro-Awami League", "Leans Awami League", "AL"];
      const bnpVariants = ["Pro-BNP", "Leans BNP", "BNP"];

      if (alVariants.includes(key)) return "AL";
      if (bnpVariants.includes(key)) return "BNP";
      return "Centrist/Watchdog";
    }

    if (key === "unknown") {
      if (category === "geopolitical") return "Neutral/National Interest";
      if (category === "socio_cultural") return "Moderate";
    }
    return key;
  };

  const biasGroups = useMemo(() => {
    const groups: Record<string, ISource[]> = {};
    sources.forEach((src) => {
      const rawKey = src.bias_label?.[selectedCategory];
      const key = rawKey
        ? normalizeBiasKey(selectedCategory, rawKey)
        : undefined;
      if (key) {
        if (!groups[key]) groups[key] = [];
        groups[key].push(src);
      }
    });
    return groups;
  }, [sources, selectedCategory]);

  const tabs = Object.entries(biasGroups)
    .filter(([key, group]) => key && key !== "unknown")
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
      <div className="flex justify-between mb-4 gap-6 flex-wrap lg:flex-nowrap">
        {/* Tabs */}
        <div className="w-full flex items-center gap-6 flex-wrap">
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
        <Select
          value={selectedCategory}
          onValueChange={(val) => {
            setSelectedCategory(val as TSpectrumKey);
            setActiveTab(0);
          }}
        >
          <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[200px] bg-gray-200">
            <SelectValue placeholder="সূত্র নির্বাচন করুন" />
          </SelectTrigger>
          <SelectContent>
            {BIAS_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {CATEGORY_LABELS[cat.toLowerCase()]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
                  <li
                    key={i}
                    className="border-b mb-2 bg-secondary p-4 rounded-lg"
                  >
                    <div className="bg-white rounded-lg p-4 ">
                      <a
                        href={src?.final_url}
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
                      <div className="flex justify-between items-center gap-3 flex-wrap">
                        <div className="flex justify-normal items-center mt-1">
                          <Link
                            fontSize={1}
                            className="h-4 w-4 flex-shrink-0"
                          />
                          <a
                            href={src?.final_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline  text-xs max-w-[270px] sm:max-w-[400px] lg:max-w-[600px] line-clamp-1 underline"
                          >
                            <span className="ml-1 text-foreground">
                              {src?.final_url}
                            </span>
                          </a>
                        </div>
                        <div className="mt-1.5 underline flex justify-end">
                          <a
                            href={src?.final_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline font-medium whitespace-nowrap"
                          >
                            সম্পূর্ণ প্রতিবেদন পড়ুন
                          </a>
                        </div>
                      </div>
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
