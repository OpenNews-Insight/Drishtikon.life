import { FC } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import HomeTopSection from "./HomeTopSection";
import CategoryNewsGrid from "./CategoryNewsGrid";

const HomePage: FC = () => {
  const { groupedNewsArticles, isLoading, language } =
    useNewsArticleDiscovery();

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
