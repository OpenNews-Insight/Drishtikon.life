import { TrendingUp } from "lucide-react";
import React from "react";

const DetailsBiasGridSkeleton = () => (
  <div className="overflow-hidden animate-pulse">
    <div className="text-gray-800">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-32 bg-gray-200 rounded"></div>
        <TrendingUp size={18} className="text-gray-300" />
      </div>
    </div>
    {/* Bias Title Skeleton */}
    <div className="h-5 w-24 bg-gray-200 rounded mb-3"></div>
    {/* Bias Meter Skeleton */}
    <div className="w-full h-6 bg-gray-200 rounded mb-2"></div>
    <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
    <div className="w-5/6 h-3 bg-gray-100 rounded mb-1"></div>
    <div className="w-2/3 h-3 bg-gray-100 rounded"></div>
  </div>
);

export default DetailsBiasGridSkeleton;
