import { FC, useEffect } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import CategoryNewsGrid from "../components/CategoryNewsGrid";
import { useParams } from "react-router-dom";
import { TTopicCategory } from "@/types";
import InfiniteNewsGrid from "@/components/InfiniteNewsGrid";
import InfiniteNewsGridSkeleton from "@/components/skeleton-loader/InfiniteNewsGridSkeleton";
import CategoryNewsGridSkeleton from "@/components/skeleton-loader/CategoryNewsGridSkeleton";

const CategoryPage: FC = () => {
  const {
    isLoading,
    newsArticle,
    hasMoreArticle,
    loadMoreArticle,
    activeCategory,
    toggleCategory,
  } = useNewsArticleDiscovery();

  const { category } = useParams<{ category: string }>();

  useEffect(() => {
    if (category && category !== activeCategory) {
      toggleCategory(category as TTopicCategory);
    }
  }, [category, activeCategory, toggleCategory]);

  return (
    <div className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8">
      <CategoryNewsGrid newsArticle={newsArticle} hideSeeMore={true} />

      {isLoading ? (
        <InfiniteNewsGridSkeleton count={6} />
      ) : (
        <InfiniteNewsGrid
          newsArticle={newsArticle?.slice(11)}
          hasMoreArticle={hasMoreArticle}
          loadMoreArticle={loadMoreArticle}
          isLoading={isLoading}
          activeCategory={activeCategory}
        />
      )}
    </div>
  );
};

export default CategoryPage;
