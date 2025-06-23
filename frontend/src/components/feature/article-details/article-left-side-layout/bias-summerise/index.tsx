import { FC, useState } from "react";
import { cn } from "@/utils";
import { IBiasSummeriseProps, TBiasKey } from "@/types";
import { biasLabelBn, CATEGORY_LABELS } from "@/constant";

const BiasSummerise: FC<IBiasSummeriseProps> = ({ summaryData }) => {
  const biasCategories = [
    "political",
    "geopolitical",
    "socio_cultural",
  ] as const;

  const [selectedCategory, setSelectedCategory] =
    useState<(typeof biasCategories)[number]>("political");
  const [activeTab, setActiveTab] = useState(0);
  if (!summaryData) return null;

  const biasRecord = summaryData[selectedCategory];
  const tabs = (
    Object.entries(biasRecord) as [
      TBiasKey,
      { summary: string; urls: string[] }
    ][]
  )
    .filter(([, val]) => val.summary && val.summary.trim() !== "")
    .map(([key, val]) => ({
      key,
      label: biasLabelBn[key as TBiasKey] || key,
      summary: val.summary,
    }));

  return (
    <div className="w-full">
      <div className="flex justify-between mb-4">
        {/* Tabs */}
        <div className="w-full flex items-center gap-6">
          <ul className="flex flex-wrap bg-gray-200 w-max rounded-sm p-1.5 shadow-sm">
            {tabs.map((tab, idx) => (
              <li
                key={tab.key}
                className={cn(
                  `border-black border-r-2`,
                  idx === tabs.length - 1 && "border-r-0"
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
                </button>
              </li>
            ))}
          </ul>
        </div>
        <select
          className=" focus:outline-none rounded px-3 py-1 text-sm pe-5"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(
              e.target.value as (typeof biasCategories)[number]
            );
            setActiveTab(0);
          }}
        >
          {biasCategories.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat.toLowerCase()]}
            </option>
          ))}
        </select>
      </div>

      {/* Tab Content */}
      <div className="pt-6 bg-white border-gray-200">
        <div className="text-lg text-foreground leading-relaxed space-y-4">
          {activeTab >= 0 && tabs[activeTab]?.summary && (
            <div className="flex items-start gap-3 justify-start">
              <span className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0 mt-3"></span>
              <p className="flex-1">
                {tabs[activeTab]?.summary?.replace(/-/g, "")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BiasSummerise;
