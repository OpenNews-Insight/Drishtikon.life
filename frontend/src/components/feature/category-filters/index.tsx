import { FC, useEffect, useState } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import { TTopicCategory } from "@/types";
import { categoryColors, categoryLabels, cn } from "@/utils";
import { allCategories } from "@/constant";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

const CategoryFilters: FC = () => {
  const navigate = useNavigate();
  const { activeCategory, toggleCategory } = useNewsArticleDiscovery();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCategoryToggle = (category: TTopicCategory) => {
    toggleCategory(category);
    if (category === "all") navigate(`/`);
    else navigate(`/category/${category}`);
  };

  return (
    <div
      className={cn(
        `sticky top-3 z-10 backdrop-blur-[50px] transition-all py-6 container max-w-[82rem] mx-auto `,
        scrolled && "px-6 rounded-lg py-4 max-w-[78.5rem]"
      )}
    >
      <div className="flex flex-wrap gap-2 ">
        {allCategories.map((category: TTopicCategory) => {
          return (
            <Badge
              key={category}
              className={cn(
                `cursor-pointer px-4 py-1.5 rounded-full font-medium shadow-sm transition-all hover:bg-primary/10 hover:text-primary text-lg`,
                categoryColors[category],
                activeCategory.includes(category) &&
                  "bg-primary text-primary-foreground border-2 border-primary scale-105"
              )}
              onClick={() => handleCategoryToggle(category)}
            >
              {categoryLabels[category]}
            </Badge>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilters;
