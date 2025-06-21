import { FC } from "react";
import { INewsCardSmallProps } from "@/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categoryColors, categoryLabels, cn, slugify } from "@/utils";
import { unsplashImages } from "@/constant";

const NewsCardSmall: FC<INewsCardSmallProps> = ({ newsArticle }) => {
  const navigate = useNavigate();
  const { title, info, category, _id, last_updated } = newsArticle;

  // const { image } = info;

  const image = `https://images.unsplash.com/${
    unsplashImages[parseInt(_id, 36) % unsplashImages?.length]
  }?auto=format&fit=facearea&w=500&h=220&q=80`;

  const handleCardClick = () => {
    const dateObj = new Date(last_updated);

    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");

    const slug = slugify(title);

    navigate(`/article/${year}/${month}/${day}/${slug}?id=${_id}`);
  };

  return (
    <Card
      onClick={handleCardClick}
      className="w-full h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer"
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && handleCardClick()
      }
    >
      <div className="flex justify-between items-center gap-5 w-full">
        <div className="flex-grow">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start mb-2">
              <Badge
                className={cn(
                  `cursor-pointer px-3 py-1 rounded-full text-sm font-semibold shadow-sm transition-all hover:bg-primary/10 hover:text-primary`,
                  "bg-gray-50 text-gray-700 border-gray-200",
                  categoryColors[category]
                )}
              >
                {categoryLabels[category]}
              </Badge>
            </div>
            <h3 className="text-lg font-bold leading-tight text-foreground">
              {title}
            </h3>
          </CardHeader>
          <CardContent className="pb-1">
            <div className="flex items-center justify-between mt-2 gap-2">
              <div className="flex items-center gap-2 mb-1">
                <BarChart className="h-4 w-4 text-primary" />
                <span className="text-lg font-medium text-foreground">
                  পক্ষপাত
                </span>
              </div>
            </div>
          </CardContent>
        </div>
        {image && (
          <div className="h-full p-6">
            <img
              src={image}
              alt={title}
              className="h-full max-h-[150px] rounded-2xl aspect-square"
              draggable={false}
            />
          </div>
        )}
      </div>
    </Card>
  );
};

export default NewsCardSmall;
