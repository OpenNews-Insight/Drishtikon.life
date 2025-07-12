import { FC, useEffect, useState } from "react";
import {
  ApiDataType,
  IHomePageCategoryNewsGridProps,
  INewsArticle,
  ResponseType,
} from "@/types";
import { ArrowBigRight } from "lucide-react";
import CategoryNewsGridSkeleton from "@/components/skeleton-loader/CategoryNewsGridSkeleton";
import NewsCard from "@/components/feature/news-card";
import { apiService, createRequestUrl } from "@/utils";

const HomePageCategoryNewsGrid: FC<IHomePageCategoryNewsGridProps> = ({
  category,
}) => {
  const [newsArticle, setNewsArticle] = useState<INewsArticle[]>([]);

  const fetchArticlesData = async () => {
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
        const newsArticleResult: INewsArticle[] = res?.data?.results ?? [];
        setNewsArticle(newsArticleResult);
      }
    });
  };

  useEffect(() => {
    fetchArticlesData();
  }, []);

  if (!newsArticle?.[0]) return <CategoryNewsGridSkeleton hideSeeMore={true} />;
  return (
    <>
      <div className="flex justify-between items-center gap-3 flex-wrap w-full ">
        <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground my-4">
          {newsArticle?.[0]?.category}
        </h1>

        <a
          href={`/category/${newsArticle?.[0]?.category}`}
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
          {newsArticle?.[0] && (
            <NewsCard
              newsArticle={newsArticle[0]}
              isFeaturedCard={true}
              activeCategory={category}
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
          {newsArticle?.[1] && (
            <NewsCard newsArticle={newsArticle[1]} activeCategory={category} />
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
          {newsArticle?.[2] && (
            <NewsCard newsArticle={newsArticle[2]} activeCategory={category} />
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
          {newsArticle?.[3] && (
            <NewsCard newsArticle={newsArticle[3]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-2
    order-5 md:order-none
  "
        >
          {newsArticle?.[4] && (
            <NewsCard newsArticle={newsArticle[4]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-3
    order-6 md:order-none
  "
        >
          {newsArticle?.[5] && (
            <NewsCard newsArticle={newsArticle[5]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-4
    order-7 md:order-none
  "
        >
          {newsArticle?.[6] && (
            <NewsCard newsArticle={newsArticle[6]} activeCategory={category} />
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
          {newsArticle?.[7] && (
            <NewsCard newsArticle={newsArticle[7]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-2
    order-9 md:order-none
  "
        >
          {newsArticle?.[8] && (
            <NewsCard newsArticle={newsArticle[8]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-3
    order-10 md:order-none
  "
        >
          {newsArticle?.[9] && (
            <NewsCard newsArticle={newsArticle[9]} activeCategory={category} />
          )}
        </div>
        <div
          className="
    row-span-1 col-span-1
    md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-4
    order-11 md:order-none
  "
        >
          {newsArticle?.[10] && (
            <NewsCard newsArticle={newsArticle[10]} activeCategory={category} />
          )}
        </div>
      </div>
    </>
  );
};

export default HomePageCategoryNewsGrid;
