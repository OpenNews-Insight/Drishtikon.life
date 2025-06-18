import { FC } from "react";
import { useDiscovery } from "../contexts/DiscoveryContext";
import { Badge } from "./ui/badge";
import { TopicCategory } from "@/types";
import { categoryColors, categoryLabels } from "@/utils";
import { allCategories } from "@/constant";

const CategoryFilters: FC = () => {
  const { activeCategories, toggleCategory } = useDiscovery();

  return (
    <div className="mb-6">
      <div className="flex items-center mb-2">
        <h2 className="text-md font-semibold text-foreground">
          Your Interests
        </h2>
        {activeCategories.length > 0 && (
          <button
            className="text-xs ml-4 text-muted-foreground hover:text-primary underline"
            onClick={() => {
              activeCategories.forEach((cat) => toggleCategory(cat));
            }}
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {allCategories.map((category: TopicCategory) => {
          const isActive = activeCategories.includes(category);
          const baseStyles = categoryColors[category];

          return (
            <Badge
              key={category}
              className={`cursor-pointer px-4 py-2 rounded-full font-medium shadow-sm transition-all ${baseStyles} ${
                isActive
                  ? "bg-primary text-primary-foreground border-2 border-primary scale-105"
                  : "hover:bg-primary/10 hover:text-primary"
              }`}
              onClick={() => toggleCategory(category)}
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
