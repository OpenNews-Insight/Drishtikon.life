import { FC, useEffect, useRef } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import { useParams } from "react-router-dom";
import { TTopicCategory } from "@/types";
import InfiniteNewsGrid from "@/components/feature/infinite-news-grid";
import InfiniteNewsGridSkeleton from "@/components/skeleton-loader/InfiniteNewsGridSkeleton";
import CategoryNewsGrid from "@/components/feature/category-news-grid";

const CategoryPageLayout: FC = () => {
  const {
    isLoading,
    newsArticle,
    hasMoreArticle,
    loadMoreArticle,
    activeCategory,
    toggleCategory,
  } = useNewsArticleDiscovery();
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  const { category } = useParams<{ category: string }>();

  useEffect(() => {
    if (category && category !== activeCategory) {
      toggleCategory(category as TTopicCategory);
    }
  }, [category, activeCategory, toggleCategory]);

  return (
    <div
      ref={gridContainerRef}
      className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8"
    >
      <CategoryNewsGrid
        newsArticle={newsArticle}
        hideSeeMore={true}
        activeCategory={activeCategory}
      />

      {isLoading ? (
        <InfiniteNewsGridSkeleton count={6} />
      ) : (
        <InfiniteNewsGrid
          newsArticle={newsArticle?.slice(11)}
          hasMoreArticle={hasMoreArticle}
          loadMoreArticle={loadMoreArticle}
          isLoading={isLoading}
          activeCategory={activeCategory}
          gridContainerRef={gridContainerRef}
        />
      )}
    </div>
  );
};

export default CategoryPageLayout;
