import { FC } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import { Skeleton } from "./ui/skeleton";
import HomeTopSection from "./HomeTopSection";
import CategoryNewsGrid from "./CategoryNewsGrid";

const HomePage: FC = () => {
  const { groupedNewsArticles, isLoading, language } =
    useNewsArticleDiscovery();

  if (isLoading) {
    return (
      <div className="flex gap-6 min-w-[600px]">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-full min-w-[340px] max-w-sm">
            <Skeleton className="h-[350px] w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <HomeTopSection
        groupedNewsArticles={groupedNewsArticles}
        language={language}
      />

      <CategoryNewsGrid newsArticle={groupedNewsArticles?.["বাংলাদেশ"]} />
      <CategoryNewsGrid newsArticle={groupedNewsArticles?.["বিশ্ব"]} />
      <CategoryNewsGrid newsArticle={groupedNewsArticles?.["ব্যবসায়"]} />
      <CategoryNewsGrid newsArticle={groupedNewsArticles?.["খেলাধূলা"]} />
      <CategoryNewsGrid newsArticle={groupedNewsArticles?.["বিনোদন"]} />
    </>
  );
};

export default HomePage;
