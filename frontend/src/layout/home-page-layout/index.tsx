import { FC } from "react";
import HomeTopSection from "@/components/feature/home-top-section";
import HomePageCategoryNewsGrid from "@/components/feature/homepage-category-news-grid";

const HomePageLayout: FC = () => {
  return (
    <div className="bg-background min-h-screen container max-w-7xl mx-auto px-4 pb-8">
      <HomeTopSection />

      <HomePageCategoryNewsGrid category={"bangladesh"} />
      <HomePageCategoryNewsGrid category={"world"} />
      <HomePageCategoryNewsGrid category={"business"} />
      <HomePageCategoryNewsGrid category={"sports"} />
      <HomePageCategoryNewsGrid category={"entertainment"} />
    </div>
  );
};

export default HomePageLayout;
