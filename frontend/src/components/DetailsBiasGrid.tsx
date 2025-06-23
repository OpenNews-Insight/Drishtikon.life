import { TrendingUp } from "lucide-react";
import BiasMeter from "./feature/Bias/bias-meter";

const DetailsBiasGrid = ({ newsArticle }) => {
  return (
    <div className="overflow-hidden">
      <div className=" text-gray-800 ">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 text-gray-800 ">
          <h3 className="text-lg font-bold ">Bias Distribution</h3>
          <TrendingUp size={18} />
        </div>
      </div>

      {newsArticle?.category !== "খেলাধূলা" &&
        newsArticle?.category !== "বিনোদন" && (
          <>
            <h1 className="text-lg font-semibold mb-2 text-foreground">
              পক্ষপাত
            </h1>
            <div>
              <BiasMeter
                sources={newsArticle?.info?.sources}
                isFeaturedCard={false}
              />
            </div>
          </>
        )}
    </div>
  );
};

export default DetailsBiasGrid;
