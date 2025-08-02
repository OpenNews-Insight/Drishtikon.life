import { FC, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BellIcon, RefreshCw } from "lucide-react";
import CategoryFilters from "@/components/feature/category-filters";
import AuthModal from "@/components/feature/auth-modal";
import { Button } from "@/components/ui/button";
import { dispatchEvent } from "@/event";
import { cn } from "@/utils";

const Header: FC = () => {
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const [openAuthModal, setOpenAuthModal] = useState<boolean>(false);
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
    }, 500);
  };

  return (
    <>
      <header className="w-[98%] sm:w-full flex flex-wrap justify-between items-center gap-2 mt-1 sm:mt-8 bg-card py-2 sm:py-4 rounded-xl shadow-sm border border-border container max-w-7xl mx-auto px-6">
        <div className="w-full flex justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <Link to="/">
              <img
                src="/drishtikon-logo.png"
                className="h-10 w-10 rounded-full"
                aria-label="দৃষ্টিকোণ লোগো"
                alt="দৃষ্টিকোণ লোগো"
              />
            </Link>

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
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {lastRefreshed && (
              <p className="text-xs sm:text-base text-muted-foreground hidden sm:block ">
                সর্বশেষ আপডেট{" "}
                <span className="font-medium">
                  {`${lastRefreshed.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}`}
                </span>
              </p>
            )}
            <Button
              onClick={handleRefresh}
              disabled={!lastRefreshed}
              variant="outline"
              className="font-semibold rounded-sm border border-foreground hover:border-primary h-10"
            >
              <RefreshCw
                className={cn("h-4 w-4", !lastRefreshed && "animate-spin")}
              />
              <span className="hidden sm:block">রিফ্রেশ</span>
            </Button>
            <Link to="/subscribe">
              <Button
                className={cn(
                  "w-max gap-2 text-foreground font-bold px-3 py-2 bg-clip-padding  group relative inline-flex items-center justify-center rounded-sm border border-neutral-200 bg-transparent hover:bg-foreground hover:text-white transition-all duration-100 [box-shadow:5px_5px_rgb(82_82_82)] active:translate-x-[3px] active:translate-y-[3px] active:[box-shadow:0px_0px_rgb(82_82_82)] mt-[-2px] whitespace-nowrap overflow-hidden text-ellipsis hover:translate-y-[1px] h-9"
                )}
              >
                <BellIcon className="animate-pulse" />{" "}
                <span className="hidden sm:block">Subscribe</span>
              </Button>
            </Link>
            <Button
              variant="outline"
              className="bg-primary text-primary-foreground hover:bg-primary/80 transition gap-2 rounded-sm"
              onClick={() => setOpenAuthModal(true)}
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      <CategoryFilters />
      <AuthModal open={openAuthModal} setOpen={() => setOpenAuthModal(false)} />
    </>
  );
};

export default Header;
