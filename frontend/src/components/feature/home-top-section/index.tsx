import { FC, useCallback, useEffect, useState } from "react";
import { ApiDataType, INewsArticle, ResponseType } from "@/types";
import NewsCard from "@/components/feature/news-card";
import HomeTopSectionSkeleton from "@/components/skeleton-loader/HomeTopSectionSkeleton";
import { apiService, createRequestUrl, formatBengaliDateTime } from "@/utils";

const HomeTopSection: FC = () => {
  const [featuredNewsArticles, setFeaturedNewsArticles] = useState<
    INewsArticle[]
  >([]);

  const fetchFeaturedNews = useCallback(async () => {
    const apiData: ApiDataType = {
      method: "get",
      url: createRequestUrl({
        url: `/featured/`,
      }),
    };
    await apiService(apiData, (res: ResponseType) => {
      if (res) {
        const apiresult: INewsArticle[] = res.data.data ?? [];

        setFeaturedNewsArticles(apiresult);
      }
    });
  }, []);

  useEffect(() => {
    fetchFeaturedNews();
  }, []);

  if (!featuredNewsArticles) return <HomeTopSectionSkeleton />;

  return (
    <>
      <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground mt-2">
        আপনার ব্রিফিং
      </h1>
      <h5 className="mb-2 text-lg"> {formatBengaliDateTime()}</h5>

      <div className="grid grid-cols-1 grid-rows-5 md:grid-cols-8 md:grid-rows-2 bg-secondary gap-4 w-full max-w-7xl mx-auto mb-4 rounded-lg min-h-sm p-4">
        {/* Large center card - FIRST on mobile, CENTER on desktop */}
        <div className="row-span-1 col-span-1 md:row-span-2 md:col-span-4 md:col-start-3 md:row-start-1 order-1 md:order-none">
          {featuredNewsArticles["বাংলাদেশ"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["বাংলাদেশ"][0]}
              showImage={true}
              isFeaturedCard={true}
              showSummary={true}
              category={"বাংলাদেশ"}
            />
          )}
        </div>
        {/* Top left */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-1 order-2 md:order-none">
          {featuredNewsArticles["বিশ্ব"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["বিশ্ব"][0]}
              showImage={true}
              category={"বিশ্ব"}
            />
          )}
        </div>
        {/* Top right */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-1 order-3 md:order-none">
          {featuredNewsArticles["ব্যবসায়"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["ব্যবসায়"][0]}
              showImage={true}
              category={"ব্যবসায়"}
            />
          )}
        </div>
        {/* Bottom left */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-2 order-4 md:order-none">
          {featuredNewsArticles["খেলাধূলা"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["খেলাধূলা"][0]}
              showImage={true}
              category={"খেলাধূলা"}
            />
          )}
        </div>
        {/* Bottom right */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-2 order-5 md:order-none">
          {featuredNewsArticles["বিনোদন"]?.[0] && (
            <NewsCard
              newsArticle={featuredNewsArticles["বিনোদন"][0]}
              showImage={true}
              category={"বিনোদন"}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default HomeTopSection;
