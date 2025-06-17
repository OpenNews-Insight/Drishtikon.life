import { cn } from "@/utils";
import { Scale } from "lucide-react";
import { useState } from "react";



const BiasSummerise = ({ summeriseData }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full ">
      {/* Tab Headers */}
      <div className="w-full flex justify-normal items-center gap-6">
        <ul className="flex flex-wrap bg-gray-200 w-max rounded-sm p-1.5 shadow-sm">
          {summeriseData?.map((tab, index) => (
            <li
              key={index}
              className={cn(
                `border-black border-r-2`,
                index === summeriseData.length - 1 && "border-r-0"
              )}
            >
              <button
                onClick={() => setActiveTab(index)}
                className={cn(
                  "mx-2 inline-block py-1.5 px-4 text-sm font-medium text-center rounded-sm transition-all duration-200 hover:text-white hover:bg-blue-600/80",
                  activeTab === index &&
                    "bg-blue-600 text-white shadow-md transform scale-105"
                )}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
        <ul>
          <button
            onClick={() => setActiveTab(1)}
            className={cn(
              " flex justify-start items-center gap-2 mx-2 py-2.5 px-4 text-sm font-medium text-center rounded-sm transition-all duration-200 bg-gray-200 shadow-md transform scale-105 "
            )}
          >
            <Scale size={16} />
            Bias Comparisom
          </button>
        </ul>
      </div>
      {/* Tab Content */}
      <div className="pt-6 bg-white border-gray-200">
        <div className="text-lg text-foreground leading-relaxed space-y-4">
          {summeriseData[activeTab]?.content?.map((paragraph, index) => (
            <div key={index} className="flex items-start gap-3 justify-start">
              <span className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0 mt-3"></span>
              <p className="flex-1">{paragraph}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BiasSummerise;
