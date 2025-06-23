import { FC, useEffect } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import HomeTopSection from "@/components/feature/home-top-section";
import CategoryNewsGrid from "@/components/feature/category-news-grid";

const HomePageLayout: FC = () => {
  const { groupedNewsArticles, activeCategory, language, toggleCategory } =
    useNewsArticleDiscovery();

  useEffect(() => {
    if (activeCategory !== "all") toggleCategory("all");
  }, [activeCategory]);

  return (
    <div className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8">
      <HomeTopSection
        groupedNewsArticles={groupedNewsArticles}
        language={language}
      />

      <CategoryNewsGrid
        newsArticle={groupedNewsArticles?.["বাংলাদেশ"]}
        activeCategory={activeCategory}
      />
      <CategoryNewsGrid
        newsArticle={groupedNewsArticles?.["বিশ্ব"]}
        activeCategory={activeCategory}
      />
      <CategoryNewsGrid
        newsArticle={groupedNewsArticles?.["ব্যবসায়"]}
        activeCategory={activeCategory}
      />
      <CategoryNewsGrid
        newsArticle={groupedNewsArticles?.["খেলাধূলা"]}
        activeCategory={"খেলাধূলা"}
      />
      <CategoryNewsGrid
        newsArticle={groupedNewsArticles?.["বিনোদন"]}
        activeCategory={"বিনোদন"}
      />
    </div>
  );
};

export default HomePageLayout;
