import React from "react";
import BiasSummeriseSkeleton from "./BiasSummeriseSkeleton";
import NewsSourceDashBoardSkeleton from "./NewsSourceDashBoardSkeleton";

const ArticleLeftSideLayoutSkeleton = () => (
  <article className="w-full space-y-8 animate-pulse">
    <nav>
      <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
    </nav>
    <header>
      <div className="h-10 w-2/3 bg-gray-200 rounded mb-2"></div>
    </header>
    <BiasSummeriseSkeleton />
    <hr className="mt-8 mb-12 border-border" />
    {/* Sources Skeleton */}
    <section>
      <div className="h-6 w-24 bg-gray-200 rounded mb-4"></div>
      <NewsSourceDashBoardSkeleton />
    </section>
  </article>
);

export default ArticleLeftSideLayoutSkeleton;
