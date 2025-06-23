import { TrendingUp } from "lucide-react";
import BiasMeter from "./feature/Bias/bias-meter";

const DetailsBiasGrid = ({ newsArticle }) => {
  return (
    <div className="overflow-hidden">
      {newsArticle?.category !== "খেলাধূলা" &&
        newsArticle?.category !== "বিনোদন" && (
          <>
            <div className=" text-gray-800 ">
              {/* Header */}
              <div className="flex items-center justify-between mb-4 text-gray-800 ">
                <h3 className="text-lg font-bold ">পক্ষপাত</h3>
                <TrendingUp size={18} />
              </div>
            </div>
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
