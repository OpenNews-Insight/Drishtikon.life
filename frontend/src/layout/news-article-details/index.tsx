import { FC, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmptyPlaceHolder from "@/components/feature/empty-placeholder";
import { ApiDataType, INewsArticle } from "@/types";
import { apiService, AxiosResponse, createRequestUrl } from "@/utils";
import ArticleLeftSideLayout from "@/components/feature/article-details/article-left-side-layout";
import ArticleRightSideLayout from "@/components/feature/article-details/article-right-side-layout";
import ArticleLeftSideLayoutSkeleton from "@/components/skeleton-loader/ArticleLeftSideLayoutSkeleton";
import NewsArticleFollowup from "@/components/feature/article-details/news-article-followup";
import AnalysisFollowup from "@/components/feature/analysis-followup";

const NewsArticleDetails: FC = () => {
  const query = new URLSearchParams(useLocation().search);
  const id = query.get("id");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [newsArticle, setNewsArticle] = useState<INewsArticle | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchArticlesData();
  }, [id]);

  const fetchArticlesData = async () => {
    setIsLoading(true);
    const apiData: ApiDataType = {
      method: "get",
      url: createRequestUrl({
        url: `/article/${id}`,
      }),
    };

    await apiService(apiData, (res: AxiosResponse | null | undefined) => {
      if (res) {
        const newsArticleResult: INewsArticle = res?.data?.result;
        setNewsArticle(res?.data?.result);
      }
      setIsLoading(false);
    });
  };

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
          <aside className="w-full md:w-1/3">
            <ArticleRightSideLayout newsArticle={newsArticle} />
          </aside>
        </div>
      </main>
      <NewsArticleFollowup newsArticle={newsArticle} />
      <AnalysisFollowup />
    </div>
  );
};

export default NewsArticleDetails;
