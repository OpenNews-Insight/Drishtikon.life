import { FC, useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ApiDataType,
  INewsArticle,
  ResponseType,
  TTopicCategory,
} from "@/types";
import InfiniteNewsGrid from "@/components/feature/infinite-news-grid";
import InfiniteNewsGridSkeleton from "@/components/skeleton-loader/InfiniteNewsGridSkeleton";
import CategoryNewsGrid from "@/components/feature/category-news-grid";
import { apiService, createRequestUrl } from "@/utils";

const CategoryPageLayout: FC = () => {
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  const { category } = useParams<{ category: TTopicCategory }>();
  const [newsArticle, setNewsArticle] = useState<INewsArticle[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasMoreArticle, setHasMoreArticle] = useState<boolean>(false);

  const fetchArticlesData = useCallback(
    async (page = currentPage) => {
      setIsLoading(true);
      const apiData: ApiDataType = {
        method: "get",
        url: createRequestUrl({
          url: `/${category}/article/`,
          params: {
            page: 1,
            page_size: 11,
          },
        }),
      };

      await apiService(apiData, (res: ResponseType) => {
        if (res) {
          setHasMoreArticle(res?.data?.next !== null);
          const newsArticleResult: INewsArticle[] = res?.data?.results ?? [];
          if (page === 1) {
            setNewsArticle(newsArticleResult);
          } else {
            setNewsArticle((prev) => [...prev, ...newsArticleResult]);
          }
        }
        setIsLoading(false);
      });
    },
    [category]
  );

  const loadMoreArticle = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchArticlesData(nextPage);
  };

  useEffect(() => {
    fetchArticlesData(1);
  }, [category]);

  return (
    <div
      ref={gridContainerRef}
      className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8"
    >
      <CategoryNewsGrid
        newsArticle={newsArticle}
        hideSeeMore={true}
        activeCategory={category}
      />

      {isLoading ? (
        <InfiniteNewsGridSkeleton count={6} />
      ) : (
        <InfiniteNewsGrid
          newsArticle={newsArticle?.slice(11)}
          hasMoreArticle={hasMoreArticle}
          loadMoreArticle={loadMoreArticle}
          isLoading={isLoading}
          activeCategory={category}
          gridContainerRef={gridContainerRef}
        />
      )}
    </div>
  );
};

export default CategoryPageLayout;
