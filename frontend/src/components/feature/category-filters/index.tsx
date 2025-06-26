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
    const handleScroll = () => setScrolled(window.scrollY > 70);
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
        "sticky top-3 z-10 backdrop-blur-[50px] transition-all py-4 container max-w-[82rem] mx-auto",
        scrolled && "px-2 rounded-lg py-3 max-w-[78.5rem]"
      )}
    >
      <div
        className={cn(
          "flex gap-2 overflow-x-auto scrollbar-hide flex-nowrap sm:flex-wrap",
          "pb-2"
        )}
        style={{ WebkitOverflowScrolling: "touch" }}
        role="tablist"
        aria-label="Category Filters"
      >
        {allCategories.map((category: TTopicCategory) => (
          <Badge
            key={category}
            className={cn(
              "cursor-pointer px-4 py-1.5 rounded-full font-medium shadow-sm transition-all hover:bg-primary/10 hover:text-primary text-base sm:text-lg whitespace-nowrap",
              categoryColors[category],
              activeCategory.includes(category) &&
                "bg-primary text-primary-foreground border-2 border-primary scale-105"
            )}
            onClick={() => handleCategoryToggle(category)}
            aria-selected={activeCategory.includes(category)}
            tabIndex={0}
          >
            {categoryLabels[category]}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilters;
