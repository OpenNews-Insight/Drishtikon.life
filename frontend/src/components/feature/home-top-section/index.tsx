import { FC } from "react";
import { IHomeTopSectionProps } from "@/types";
import NewsCard from "@/components/feature/news-card";
import HomeTopSectionSkeleton from "@/components/skeleton-loader/HomeTopSectionSkeleton";

const HomeTopSection: FC<IHomeTopSectionProps> = ({
  groupedNewsArticles,
  language,
}) => {
  if (!groupedNewsArticles) return <HomeTopSectionSkeleton />;

  const now = new Date();

  const dayName = now.toLocaleDateString("bn-BD", { weekday: "long" });
  const dayNumber = now.toLocaleDateString("bn-BD", { day: "numeric" });
  const monthName = now.toLocaleDateString("bn-BD", { month: "long" });
  const yearNumber = now.toLocaleDateString("bn-BD", { year: "numeric" });

  const formattedDate = `${dayName} ${dayNumber} ${monthName}, ${yearNumber}`;
  return (
    <>
      <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground mt-2">
        আপনার ব্রিফিং
      </h1>
      <h5 className="mb-2 text-lg"> {formattedDate}</h5>

      <div className="grid grid-cols-1 grid-rows-5 md:grid-cols-8 md:grid-rows-2 bg-secondary gap-4 w-full max-w-7xl mx-auto mb-4 rounded-lg min-h-sm p-4">
        {/* Large center card - FIRST on mobile, CENTER on desktop */}
        <div className="row-span-1 col-span-1 md:row-span-2 md:col-span-4 md:col-start-3 md:row-start-1 order-1 md:order-none">
          {groupedNewsArticles["বাংলাদেশ"]?.[0] && (
            <NewsCard
              newsArticle={groupedNewsArticles["বাংলাদেশ"][0]}
              showImage={true}
              isFeaturedCard={true}
              showSummary={true}
              language={language}
            />
          )}
        </div>
        {/* Top left */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-1 order-2 md:order-none">
          {groupedNewsArticles["বিশ্ব"]?.[0] && (
            <NewsCard
              newsArticle={groupedNewsArticles["বিশ্ব"][0]}
              showImage={true}
            />
          )}
        </div>
        {/* Top right */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-1 order-3 md:order-none">
          {groupedNewsArticles["ব্যবসায়"]?.[0] && (
            <NewsCard
              newsArticle={groupedNewsArticles["ব্যবসায়"][0]}
              showImage={true}
            />
          )}
        </div>
        {/* Bottom left */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-2 order-4 md:order-none">
          {groupedNewsArticles["খেলাধূলা"]?.[0] && (
            <NewsCard
              newsArticle={groupedNewsArticles["খেলাধূলা"][0]}
              showImage={true}
            />
          )}
        </div>
        {/* Bottom right */}
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-2 order-5 md:order-none">
          {groupedNewsArticles["বিনোদন"]?.[0] && (
            <NewsCard
              newsArticle={groupedNewsArticles["বিনোদন"][0]}
              showImage={true}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default HomeTopSection;
