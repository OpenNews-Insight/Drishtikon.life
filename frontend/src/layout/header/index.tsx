import { FC, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CategoryFilters from "@/components/feature/category-filters";
import { dispatchEvent } from "@/event";

const Header: FC = () => {
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  useEffect(() => {
    setLastRefreshed(new Date());
  }, []);

  const handleRefresh = () => {
    setLastRefreshed(null);
    dispatchEvent("FETCH-FEATURED-ARTICLE");
    dispatchEvent("FETCH-CATEGORIES-ARTICLES");
    dispatchEvent("FETCH-ARTICLE-DETAILS");
    setTimeout(() => {
      setLastRefreshed(new Date());
    }, 1000);
  };

  return (
    <>
      <header className=" w-[98%] sm:w-full flex flex-wrap justify-between items-center gap-2 mt-1 sm:mt-8 bg-card py-2 sm:py-4 rounded-xl shadow-sm border border-border container max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-max flex-shrink-0">
          <span className="inline-flex rounded-full bg-primary/10  mr-2">
            <Link to="/">
              <img
                src="/drishtikon-logo.png"
                className="h-10 w-10 rounded-full"
                aria-label="দৃষ্টিকোণ লোগো"
                alt="দৃষ্টিকোণ লোগো"
              />
            </Link>
          </span>
          <div className="flex flex-col">
            <Link to="/">
              <h1 className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
                দৃষ্টিকোণ
              </h1>
            </Link>
            <p className="text-muted-foreground mt-1 text-xs sm:text-sm hidden sm:block">
              এআই দ্বারা চালিত ট্রেন্ডিং টপিক, প্রশ্ন এবং বিশ্লেষণ
            </p>
          </div>
          {/* Mobile-only Refresh Button */}
          <Button
            onClick={handleRefresh}
            className="bg-primary text-primary-foreground hover:bg-primary/80 transition flex sm:hidden ml-auto"
            disabled={!lastRefreshed}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${!lastRefreshed ? "animate-spin" : ""}`}
            />
            রিফ্রেশ
          </Button>
        </div>

        <div className="hidden sm:flex items-center gap-4 flex-wrap">
          {lastRefreshed && (
            <p className="text-xs sm:text-base text-muted-foreground ">
              সর্বশেষ আপডেট{" "}
              <span className="font-medium">{`${lastRefreshed.toLocaleTimeString(
                [],
                { hour: "2-digit", minute: "2-digit" }
              )}`}</span>
            </p>
          )}
          <Button
            onClick={handleRefresh}
            className="bg-primary text-primary-foreground hover:bg-primary/80 transition"
            disabled={!lastRefreshed}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${!lastRefreshed ? "animate-spin" : ""}`}
            />
            রিফ্রেশ
          </Button>
        </div>
      </header>
      <CategoryFilters />
    </>
  );
};

export default Header;
