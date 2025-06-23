import CoverageDetails from "@/components/feature/article-details/article-right-side-layout/coverage-details";
import DetailsBiasGrid from "@/components/DetailsBiasGrid";
import CoverageDetailsSkeleton from "@/components/skeleton-loader/CoverageDetailsSkeleton";
import { IArticleRightSideLayoutProps } from "@/types";
import { FC } from "react";
import DetailsBiasGridSkeleton from "@/components/skeleton-loader/DetailsBiasGridSkeleton";

const ArticleRightSideLayout: FC<IArticleRightSideLayoutProps> = ({
  newsArticle,
}) => {
  const isLoading = !newsArticle;

  return (
    <div className="space-y-8">
      <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
        {isLoading ? (
          <CoverageDetailsSkeleton />
        ) : (
          <CoverageDetails newsArticle={newsArticle} />
        )}{" "}
      </div>
      <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
        {isLoading ? (
          <DetailsBiasGridSkeleton />
        ) : (
          <DetailsBiasGrid newsArticle={newsArticle} />
        )}
      </div>
    </div>
  );
};

export default ArticleRightSideLayout;
