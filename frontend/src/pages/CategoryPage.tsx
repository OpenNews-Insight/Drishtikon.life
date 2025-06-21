import { FC, useEffect, useRef } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import { Skeleton } from "../components/ui/skeleton";
import CategoryNewsGrid from "../components/CategoryNewsGrid";
import { useParams } from "react-router-dom";
import { TTopicCategory } from "@/types";
import InfiniteNewsGrid from "@/components/InfiniteNewsGrid";

const CategoryPage: FC = () => {
  const {
    isLoading,
    newsArticle,
    hasMoreArticle,
    loadMoreArticle,
    activeCategory,
    toggleCategory,
  } = useNewsArticleDiscovery();

  console.log("newsArticle", newsArticle, activeCategory);

  const { category } = useParams<{ category: string }>();

  useEffect(() => {
    if (category && category !== activeCategory) {
      toggleCategory(category as TTopicCategory);
    }
  }, [category, activeCategory, toggleCategory]);

  return (
    <div className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8">
      {isLoading && (
        <div className="flex gap-6 min-w-[600px]">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-full min-w-[340px] max-w-sm">
              <Skeleton className="h-[350px] w-full rounded-lg" />
            </div>
          ))}
        </div>
      )}
      <CategoryNewsGrid newsArticle={newsArticle} hideSeeMore={true} />
      <InfiniteNewsGrid
        newsArticle={newsArticle?.slice(11)}
        hasMoreArticle={hasMoreArticle}
        loadMoreArticle={loadMoreArticle}
        isLoading={isLoading}
        activeCategory={activeCategory}
      />
    </div>
  );
};

export default CategoryPage;
