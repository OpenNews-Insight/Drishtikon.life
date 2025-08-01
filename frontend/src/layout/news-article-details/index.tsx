import { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmptyPlaceHolder from "@/components/feature/empty-placeholder";
import ArticleLeftSideLayout from "@/components/feature/article-details/article-left-side-layout";
import ArticleRightSideLayout from "@/components/feature/article-details/article-right-side-layout";
import ArticleLeftSideLayoutSkeleton from "@/components/skeleton-loader/ArticleLeftSideLayoutSkeleton";
import AnalysisFollowup from "@/components/feature/analysis-followup";
import { useNewsArticleDetails } from "@/hooks";

const NewsArticleDetails: FC = () => {
  const query = new URLSearchParams(useLocation().search);
  const id = query.get("id");
  const { isLoading, newsArticle } = useNewsArticleDetails(id);

  if (!id) {
    return (
      <div className="container w-full h-screen px-4 relative">
        <div className="flex h-full flex-col items-center justify-start text-center">
          <EmptyPlaceHolder
            title="Article Details not found"
            description="The article you are looking for does not exist or has been moved."
          />
          <Button asChild variant="outline" className="mt-4">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Discovery
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-x-12 gap-y-8">
          {isLoading ? (
            <ArticleLeftSideLayoutSkeleton />
          ) : (
            <ArticleLeftSideLayout newsArticle={newsArticle} />
          )}
          {newsArticle?.category !== "খেলাধূলা" &&
            newsArticle?.category !== "বিনোদন" && (
              <aside className="w-full md:w-1/3">
                <ArticleRightSideLayout
                  newsArticle={newsArticle}
                  isLoading={isLoading}
                />
              </aside>
            )}
        </div>
      </main>
      <AnalysisFollowup newsArticle={newsArticle} />
    </div>
  );
};

export default NewsArticleDetails;
