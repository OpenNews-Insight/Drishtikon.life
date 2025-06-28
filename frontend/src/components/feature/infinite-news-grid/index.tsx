import { useRef, useEffect, FC } from "react";
import { IInfiniteNewsGridProps } from "@/types";
import NewsCardSmall from "../news-card-small";
import InfiniteNewsGridSkeleton from "../../skeleton-loader/InfiniteNewsGridSkeleton";

const InfiniteNewsGrid: FC<IInfiniteNewsGridProps> = ({
  isLoading,
  newsArticle,
  hasMoreArticle,
  loadMoreArticle,
  activeCategory,
  gridContainerRef,
}) => {
  const loadMoreRef = useRef(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const prevCategoryRef = useRef<string | undefined>(activeCategory);

  useEffect(() => {
    if (prevCategoryRef.current !== activeCategory) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      prevCategoryRef.current = activeCategory;
    }
  }, [activeCategory]);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!hasMoreArticle || isLoading) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreArticle();
        }
      },
      { root: null, rootMargin: "0px", threshold: 1.0 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMoreArticle, isLoading, loadMoreArticle, activeCategory]);

  return (
    <div ref={gridContainerRef} className="w-full max-w-7xl mx-auto pb-8">
      <div className="grid grid-cols-1 gap-6 bg-secondary p-4 rounded-lg">
        {newsArticle.map((article, idx) => (
          <NewsCardSmall
            key={article._id || idx}
            newsArticle={article}
            activeCategory={activeCategory}
          />
        ))}
      </div>

      {hasMoreArticle && (
        <div
          ref={loadMoreRef}
          className="w-full flex justify-center py-8 my-10"
        >
          {isLoading ? (
            <InfiniteNewsGridSkeleton count={6} />
          ) : (
            <span className="text-xs text-muted-foreground">আরও দেখুন...</span>
          )}
        </div>
      )}
    </div>
  );
};

export default InfiniteNewsGrid;
