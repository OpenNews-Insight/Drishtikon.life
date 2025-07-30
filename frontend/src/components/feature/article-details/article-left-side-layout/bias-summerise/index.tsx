import { FC, useState } from "react";
import { cn } from "@/utils";
import { IBiasSummeriseProps, TSpectrumKey, TBiasKey } from "@/types";
import { BIAS_CATEGORIES, BIAS_LABEL_BN, CATEGORY_LABELS } from "@/constant";
import MarkDown from "@/components/ui/MarkDown";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BiasSummerise: FC<IBiasSummeriseProps> = ({ summaryData }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<TSpectrumKey>("political");
  const [activeTab, setActiveTab] = useState(0);
  if (!summaryData) return null;

  const biasRecord = summaryData[selectedCategory];
  const tabs = (
    Object.entries(biasRecord) as [
      TBiasKey,
      { summary: string; urls: string[] }
    ][]
  )
    .filter(
      ([key, val]) =>
        key !== "Unknown" && val.summary && val.summary.trim() !== ""
    )
    .map(([key, val]) => ({
      key,
      label: BIAS_LABEL_BN[key as TBiasKey] || key,
      summary: val.summary,
    }));

  return (
    <div className="w-full">
      <div className="w-full flex justify-between mb-4 flex-wrap lg:flex-nowrap gap-6">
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
                    "mx-2 inline-block py-1.5 px-4 text-sm font-medium text-center rounded-sm transition-all duration-200 hover:text-white hover:bg-blue-600/80 focus:outline-none",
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

        <Select
          value={selectedCategory}
          onValueChange={(val) => {
            setSelectedCategory(val as TSpectrumKey);
            setActiveTab(0);
          }}
        >
          <SelectTrigger className="flex-shrink rounded px-3 py-2 text-sm pe-5 border focus:ring-0 ring-ring ring-offset-2 max-w-[200px] bg-gray-200">
            <SelectValue placeholder="পক্ষপাত নির্বাচন করুন" />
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
          {activeTab >= 0 && tabs[activeTab]?.summary && (
            <div className="flex items-start gap-3 justify-start">
              <MarkDown string={tabs[activeTab]?.summary} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BiasSummerise;
