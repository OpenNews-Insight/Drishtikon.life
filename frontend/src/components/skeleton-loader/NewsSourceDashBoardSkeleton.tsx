import React from "react";

const NewsSourceDashBoardSkeleton = () => {
  return (
    <div className="w-full">
      {/* Tabs Skeleton */}
      <div className="flex justify-between mb-4">
        <div className="w-full flex items-center gap-6">
          <ul className="flex flex-wrap bg-gray-200 w-max rounded-sm p-1.5 shadow-sm animate-pulse">
            {[...Array(2)].map((_, idx) => (
              <li
                key={idx}
                className={`border-black border-r-2 ${
                  idx === 3 ? "border-r-0" : ""
                }`}
              >
                <div className="mx-2 inline-block py-1.5 px-8 bg-gray-300 rounded-sm"></div>
              </li>
            ))}
          </ul>
        </div>
        {/* Dropdown Skeleton */}
        <div className="w-32 h-8 bg-gray-300 rounded animate-pulse"></div>
      </div>

      {/* Card Skeletons */}
      <div className="pt-6 bg-white border-gray-200">
        <div className="space-y-4">
          {[...Array(3)].map((_, idx) => (
            <div
              key={idx}
              className="border-b mb-2 bg-secondary p-4 rounded-lg animate-pulse"
            >
              <div className="bg-white rounded-lg p-4">
                <div className="h-6 bg-gray-300 rounded w-1/3 mb-3"></div>
                <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                <div className="flex justify-between items-center gap-3 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-gray-300 rounded"></div>
                    <div className="h-4 bg-gray-300 rounded w-32"></div>
                  </div>
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSourceDashBoardSkeleton;
