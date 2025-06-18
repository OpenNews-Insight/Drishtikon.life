import React, { useState } from "react";
import { Scale, Info, Eye, Filter, Globe, TrendingUp } from "lucide-react";
import { cn } from "@/utils";
import newspaperMetadata from "@/constant/newspaper-metadata/newspaperMetadata.json";

const NewsSourceGrid = () => {
  const sources = Object.entries(newspaperMetadata).map(([name, data]) => ({
    name,
    ...data,
  }));

  // Calculate bias statistics
  const biasStats = {
    left: sources.filter((s) => s.bias === "left").length,
    center: sources.filter((s) => s.bias === "center").length,
    right: sources.filter((s) => s.bias === "right").length,
    total: sources.length,
  };

  // Calculate percentages
  const leftPercentage = Math.round((biasStats.left / biasStats.total) * 100);
  const centerPercentage = Math.round(
    (biasStats.center / biasStats.total) * 100
  );
  const rightPercentage = Math.round((biasStats.right / biasStats.total) * 100);

  // Get bias color classes
  const getBiasColor = (bias) => {
    switch (bias) {
      case "left":
        return "border-blue-500 bg-blue-50";
      case "right":
        return "border-red-500 bg-red-50";
      case "center":
        return "border-gray-500 bg-gray-50";
      default:
        return "border-gray-300 bg-gray-50";
    }
  };

  // Get factuality color
  const getFactualityColor = (factuality) => {
    switch (factuality?.toLowerCase()) {
      case "very high":
        return "bg-green-600";
      case "high":
        return "bg-green-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Header */}
      <div className=" text-gray-800 ">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 text-gray-800 ">
          <h3 className="text-lg font-bold ">Bias Distribution</h3>
          <TrendingUp size={18} />
        </div>
      </div>

      <div className="flex rounded-lg overflow-hidden h-8 mb-3">
        <div
          className="bg-blue-500 flex items-center justify-center text-white text-sm font-medium"
          style={{ width: `${leftPercentage}%` }}
        >
          {leftPercentage > 0 && `L ${leftPercentage}%`}
        </div>
        <div
          className="bg-gray-400 flex items-center justify-center text-white text-sm font-medium"
          style={{ width: `${centerPercentage}%` }}
        >
          {centerPercentage > 0 && `C ${centerPercentage}%`}
        </div>
        <div
          className="bg-red-500 flex items-center justify-center text-white text-sm font-medium"
          style={{ width: `${rightPercentage}%` }}
        >
          {rightPercentage > 0 && `R ${rightPercentage}%`}
        </div>
      </div>

      {/* Sources Grid */}
      {/* <div className="p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredSources.map((source, index) => (
            <div
              key={index}
              className={cn(
                "relative group cursor-pointer transition-all duration-200 hover:scale-105",
                "border-2 rounded-lg p-3 text-center",
                getBiasColor(source.bias)
              )}
            >
0             <div
                className={cn(
                  "absolute top-1 right-1 w-3 h-3 rounded-full",
                  getFactualityColor(source.factuality)
                )}
              ></div>

              <div className="w-12 h-12 mx-auto mb-2 bg-white rounded-full flex items-center justify-center shadow-sm overflow-hidden">
                {source.logo ? (
                  <img
                    src={source.logo}
                    alt={source.name}
                    className="w-10 h-10 object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "block";
                    }}
                  />
                ) : null}
                <span
                  className="text-lg font-bold text-gray-600"
                  style={{ display: source.logo ? "none" : "block" }}
                >
                  {source.name.charAt(0)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
};

export default NewsSourceGrid;
