import { newspaperMetadata } from "@/constant/newspaper-metadata/old-static";
import { TrendingUp } from "lucide-react";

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
    </div>
  );
};

export default NewsSourceGrid;
