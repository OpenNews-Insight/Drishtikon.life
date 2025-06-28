import React from "react";

const CoverageDetailsSkeleton = () => (
  <div className="text-gray-800 animate-pulse">
    {/* Header Skeleton */}
    <div className="flex items-center justify-between mb-1">
      <div className="h-6 w-32 bg-gray-200 rounded"></div>
      <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
    </div>

    {/* Category Skeletons */}
    {[...Array(3)].map((_, idx) => (
      <section
        key={idx}
        className="py-4 px-3 border-b-2 bg-gray-50 rounded-md mb-3"
      >
        {/* Category title */}
        <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
        {/* Total Sources */}
        <div className="flex items-center justify-between mb-2">
          <div className="h-4 w-16 bg-gray-200 rounded"></div>
          <div className="h-5 w-8 bg-gray-200 rounded"></div>
        </div>
        {/* Bias Breakdown */}
        <div className="space-y-2 mt-2">
          {[...Array(3)].map((__, i) => (
            <div className="flex items-center justify-between" key={i}>
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
              <div className="h-4 w-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
        {/* Bias Distribution Summary */}
        <div className="flex items-center justify-between mt-3">
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-gray-200 mr-1"></div>
            <div className="h-4 w-16 bg-gray-200 rounded"></div>
          </div>
        </div>
      </section>
    ))}
  </div>
);

export default CoverageDetailsSkeleton;
