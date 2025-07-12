import { FC } from "react";
import HomeTopSection from "@/components/feature/home-top-section";
import HomePageCategoryNewsGrid from "@/components/feature/homepage-category-news-grid";

const HomePageLayout: FC = () => {
  return (
    <div className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8">
      <HomeTopSection />

      <HomePageCategoryNewsGrid category={"বাংলাদেশ"} />
      <HomePageCategoryNewsGrid category={"বিশ্ব"} />
      <HomePageCategoryNewsGrid category={"ব্যবসায়"} />
      <HomePageCategoryNewsGrid category={"খেলাধূলা"} />
      <HomePageCategoryNewsGrid category={"বিনোদন"} />
    </div>
  );
};

export default HomePageLayout;
