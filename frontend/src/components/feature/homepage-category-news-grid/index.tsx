import { FC } from "react";
import { IHomePageCategoryNewsGridProps } from "@/types";
import { ArrowBigRight } from "lucide-react";
import CategoryNewsGridSkeleton from "@/components/skeleton-loader/CategoryNewsGridSkeleton";
import NewsCard from "@/components/feature/news-card";
import { useCategoryNewsArticles } from "@/hooks";

const HomePageCategoryNewsGrid: FC<IHomePageCategoryNewsGridProps> = ({
  category,
}) => {
  const { newsArticles, isLoading } = useCategoryNewsArticles(category);

  if (isLoading) return <CategoryNewsGridSkeleton hideSeeMore={true} />;
  return (
    <>
      <div className="flex justify-between items-center gap-3 flex-wrap w-full ">
        <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground my-4">
          {newsArticles?.[0]?.category}
        </h1>

        <a
          href={`/category/${newsArticles?.[0]?.category}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground cursor-pointer text-base flex justify-center items-center gap-1 font-semibold  border border-foreground  px-4 py-1.5 rounded-lg"
        >
          আরো দেখুন <ArrowBigRight className="text-foreground " />
        </a>
      </div>
      <div
        className="
  grid grid-cols-1 grid-rows-11
  md:grid-cols-11 md:grid-rows-4
  gap-4 w-full max-w-7xl mx-auto mb-4 min-h-sm bg-secondary p-4 rounded-lg
"
      >
        {/* First column: first item (tall, spans 2 rows and 5 columns) */}
        <div
          className="
    row-span-2 col-span-1
    md:row-span-2 md:col-span-5 md:col-start-1 md:row-start-1
    order-1 md:order-none
  "
        >
          {newsArticles?.[0] && (
            <NewsCard
              newsArticle={newsArticles[0]}
              isFeaturedCard={true}
              category={category}
              showImage={true}
            />
          )}
        </div>
        {/* First column: second item (below the first, spans 5 columns) */}
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-5 md:col-start-1 md:row-start-3
    order-2 md:order-none
  "
        >
          {newsArticles?.[1] && (
            <NewsCard newsArticle={newsArticles[1]} category={category} />
          )}
        </div>
        {/* First column: third item (below the second, spans 5 columns) */}
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-5 md:col-start-1 md:row-start-4
    order-3 md:order-none
  "
        >
          {newsArticles?.[2] && (
            <NewsCard newsArticle={newsArticles[2]} category={category} />
          )}
        </div>

        {/* Second column: four items (each spans 3 columns, stacked) */}
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-1
    order-4 md:order-none
  "
        >
          {newsArticles?.[3] && (
            <NewsCard newsArticle={newsArticles[3]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-2
    order-5 md:order-none
  "
        >
          {newsArticles?.[4] && (
            <NewsCard newsArticle={newsArticles[4]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-3
    order-6 md:order-none
  "
        >
          {newsArticles?.[5] && (
            <NewsCard newsArticle={newsArticles[5]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-4
    order-7 md:order-none
  "
        >
          {newsArticles?.[6] && (
            <NewsCard newsArticle={newsArticles[6]} category={category} />
          )}
        </div>

        {/* Third column: four items (each spans 3 columns, stacked) */}
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-1
    order-8 md:order-none
  "
        >
          {newsArticles?.[7] && (
            <NewsCard newsArticle={newsArticles[7]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-2
    order-9 md:order-none
  "
        >
          {newsArticles?.[8] && (
            <NewsCard newsArticle={newsArticles[8]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-3
    order-10 md:order-none
  "
        >
          {newsArticles?.[9] && (
            <NewsCard newsArticle={newsArticles[9]} category={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-4
    order-11 md:order-none
  "
        >
          {newsArticles?.[10] && (
            <NewsCard newsArticle={newsArticles[10]} category={category} />
          )}
        </div>
      </div>
    </>
  );
};

export default HomePageCategoryNewsGrid;
