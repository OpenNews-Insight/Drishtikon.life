import { FC } from "react";
import NewsCard from "@/components/feature/news-card";
import HomeTopSectionSkeleton from "@/components/skeleton-loader/HomeTopSectionSkeleton";
import { formatBengaliDateTime } from "@/utils";
import useFeaturedNewsArticles from "@/hooks/useFeaturedNewsArticles";

const HomeTopSection: FC = () => {
  const { featuredNewsArticles, isLoading } = useFeaturedNewsArticles();
  if (isLoading) return <HomeTopSectionSkeleton />;

  return (
    <>
      <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground mt-2">
        আপনার ব্রিফিং
      </h1>
      <h5 className="mb-2 text-lg"> {formatBengaliDateTime()}</h5>

      <div className="grid grid-cols-1 grid-rows-7 md:grid-cols-8 md:grid-rows-3 bg-secondary gap-4 w-full max-w-7xl mx-auto mb-4 rounded-lg min-h-sm p-4">
        {/* Large center card - spans 3 rows */}
        <div className="row-span-3 col-span-1 md:row-span-3 md:col-span-4 md:col-start-3 md:row-start-1 order-1 md:order-none">
          {featuredNewsArticles["bangladesh"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["bangladesh"][0]}
              showImage={true}
              isFeaturedCard={true}
              showSummary={true}
              category={"bangladesh"}
            />
          )}
        </div>
        {/* First card (top left) - spans 2 rows */}
        <div className="row-span-2 col-span-1 md:row-span-2 md:col-span-2 md:col-start-1 md:row-start-1 order-2 md:order-none">
          {featuredNewsArticles["world"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["world"][0]}
              showImage={true}
              category={"world"}
            />
          )}
        </div>
        {/* Second card (top right) - spans 2 rows */}
        <div className="row-span-2 col-span-1 md:row-span-2 md:col-span-2 md:col-start-7 md:row-start-1 order-3 md:order-none">
          {featuredNewsArticles["business"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["business"][0]}
              showImage={true}
              category={"business"}
            />
          )}
        </div>
        {/* Third card (bottom left) - spans 1 row */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-3 order-4 md:order-none">
          {featuredNewsArticles["sports"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["sports"][0]}
              showImage={true}
              category={"sports"}
            />
          )}
        </div>
        {/* Fourth card (bottom right) - spans 1 row */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-3 order-5 md:order-none">
          {featuredNewsArticles["entertainment"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["entertainment"][0]}
              showImage={true}
              category={"entertainment"}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default HomeTopSection;
