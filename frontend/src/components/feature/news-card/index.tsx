import React, { FC } from "react";
import { INewsCardProps } from "@/types";
import { Link } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categoryColors, categoryLabels, cn, slugify } from "@/utils";
import { unsplashImages } from "@/constant";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const NewsCard: FC<INewsCardProps> = ({
  newsArticle,
  isFeaturedCard,
  showImage,
  showSummary,
  language,
}) => {
  const navigate = useNavigate();
  const { title, category, _id, info, last_updated } = newsArticle;

  // const { image } = info;

  const summery = info?.summary?.main?.language?.[language];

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

  const handleInteractiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <Card
      onClick={handleCardClick}
      className="h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer"
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && handleCardClick()
      }
    >
      {image && (showImage || isFeaturedCard) && (
        <div className="w-full">
          <img
            src={image}
            alt={title}
            className="w-full object-cover object-center select-none aspect-video"
            draggable={false}
          />
        </div>
      )}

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
        {summery && showSummary && (
          <p className="text-foreground text-sm leading-relaxed line-clamp-2">
            {summery}
          </p>
        )}

        <div className="flex items-center justify-between mt-4 gap-2">
          <div className="w-1/2">
            <div className="flex items-center gap-2 mb-1">
              <div className="text-lg font-semibold mb-2 text-foreground/80">
                পক্ষপাত
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {isFeaturedCard && info?.sources && (
        <CardFooter
          className="flex flex-col items-start pt-2"
          onClick={handleInteractiveClick}
        >
          <div className="text-lg font-semibold mb-2 text-foreground/80">
            সূত্র
          </div>
          <ul className="space-y-1 w-full">
            {info?.sources
              ?.slice(0, 3)
              ?.map((source: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-xs">
                  <Link className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-primary" />
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex-grow"
                  >
                    <span className="ml-1 text-foreground">({source})</span>
                  </a>
                </li>
              ))}
          </ul>
        </CardFooter>
      )}
    </Card>
  );
};

export default NewsCard;
