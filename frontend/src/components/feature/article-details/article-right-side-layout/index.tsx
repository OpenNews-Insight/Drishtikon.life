import CoverageDetails from "@/components/CoverageDetails";
import { IArticleRightSideLayoutProps } from "@/types";
import React, { FC } from "react";

const ArticleRightSideLayout: FC<IArticleRightSideLayoutProps> = ({
  newsArticle,
}) => {
  return (
    <div className="space-y-8">
      <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
        <CoverageDetails newsArticle={newsArticle} />
      </div>
      <div className="p-4 rounded-sm border border-border bg-card shadow-lg">
        {/* <NewsSourceGrid /> */}
      </div>
    </div>
  );
};

export default ArticleRightSideLayout;
