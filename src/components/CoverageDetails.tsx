import { Clock, Info, TrendingUp, Users, Globe } from "lucide-react";
import { cn, getBiasDistribution } from "@/utils";

const CoverageDetails = ({ newsData }) => {
  const { articles, updated_at } = newsData;

  const biasStats = getBiasDistribution(articles);

  // Determine dominant bias
  const getDominantBias = () => {
    const max = Math.max(
      biasStats?.left.percentage,
      biasStats?.right.percentage,
      biasStats?.center.percentage
    );
    if (max === biasStats?.left.percentage)
      return {
        type: "Left",
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        max,
      };
    if (max === biasStats?.right.percentage)
      return {
        type: "Right",
        color: "text-red-600",
        bgColor: "bg-red-100",
        max,
      };
    return {
      type: "Center",
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      max,
    };
  };

  const dominantBias = getDominantBias();

  return (
    <div className=" text-gray-800 ">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 text-gray-800 ">
        <h3 className="text-lg font-bold ">Coverage Details</h3>
        <Info className={"text-gray-800 "} size={16} />
      </div>

      {/* Main Statistics */}
      <div className="space-y-3">
        {/* Total News Sources */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="">Total News Sources</span>
          </div>
          <span className="font-bold text-xl">{articles?.length}</span>
        </div>

        {/* Bias Breakdown */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="">Left</span>
            </div>
            <span className="font-semibold">{biasStats.left.count}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="">Right</span>
            </div>
            <span className="font-semibold">{biasStats.right.count}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="">Center</span>
            </div>
            <span className="font-semibold">{biasStats.center.count}</span>
          </div>
        </div>

        {/* Last Updated */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-gray-800" />
            <span className=" text-sm">Last Updated</span>
          </div>
          <span className="text-sm font-medium">{updated_at}</span>
        </div>

        {/* Bias Distribution Summary */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={14} className="text-gray-800" />
            <span className=" text-sm">Bias Distribution</span>
          </div>
          <span className={cn("text-sm font-semibold", dominantBias.color)}>
            {dominantBias.max}% {dominantBias.type}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CoverageDetails;
