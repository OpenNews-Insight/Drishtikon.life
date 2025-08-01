import { FC, useRef } from "react";
import { useParams } from "react-router-dom";
import { TTopicCategory } from "@/types";
import InfiniteNewsGrid from "@/components/feature/infinite-news-grid";
import InfiniteNewsGridSkeleton from "@/components/skeleton-loader/InfiniteNewsGridSkeleton";
import CategoryNewsGrid from "@/components/feature/category-news-grid";
import { useCategoryNewsArticles } from "@/hooks";

const CategoryPageLayout: FC = () => {
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  const { category } = useParams<{ category: TTopicCategory }>();

  const { newsArticles, isLoading, hasMore, loadMore } =
    useCategoryNewsArticles(category, { withPagination: true });

  return (
    <div
      ref={gridContainerRef}
      className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8"
    >
      <CategoryNewsGrid
        newsArticle={newsArticles}
        hideSeeMore={true}
        category={category}
        isLoading={isLoading}
      />

      {isLoading ? (
        <InfiniteNewsGridSkeleton count={6} />
      ) : (
        <InfiniteNewsGrid
          newsArticle={newsArticles?.slice(11)}
          hasMoreArticle={hasMore}
          loadMoreArticle={loadMore}
          isLoading={isLoading}
          category={category}
          gridContainerRef={gridContainerRef}
        />
      )}
    </div>
  );
};

export default CategoryPageLayout;
