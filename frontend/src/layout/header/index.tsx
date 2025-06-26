import { FC } from "react";
import { useNewsArticleDiscovery } from "@/contexts";
import { RefreshCw, Eye } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Link } from "react-router-dom";
import { LANGUAGES } from "@/constant";
import { Button } from "@/components/ui/button";
import CategoryFilters from "@/components/feature/category-filters";

const Header: FC = () => {
  const {
    refreshArticleData,
    lastRefreshed,
    isLoading,
    language,
    setLanguage,
  } = useNewsArticleDiscovery();

  return (
    <>
      <header className=" w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:mt-8 bg-card py-4 rounded-xl shadow-sm border border-border container max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-max flex-shrink-0">
          {/* Logo */}
          <span className="inline-flex rounded-full bg-primary/10 p-2 mr-2">
            <Link to="/">
              <Eye
                className="h-7 w-7 text-primary"
                aria-label="দৃষ্টিকোণ লোগো"
              />
            </Link>
          </span>
          {/* Title and Subtitle */}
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
            onClick={refreshArticleData}
            className="bg-primary text-primary-foreground hover:bg-primary/80 transition flex sm:hidden ml-auto"
            disabled={isLoading}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            রিফ্রেশ
          </Button>
        </div>

        <div className="hidden sm:flex items-center gap-4 flex-wrap">
          <div>
            {/* <Select value={language} onValueChange={(val) => setLanguage(val)}>
              <SelectTrigger className="w-[120px] bg-background border">
                <SelectValue placeholder="ভাষা নির্বাচন করুন" />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES?.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select> */}
          </div>
          {lastRefreshed && (
            <p className="text-xs text-muted-foreground ">
              সর্বশেষ আপডেট{" "}
              <span className="font-medium">{`${lastRefreshed.toLocaleTimeString(
                [],
                { hour: "2-digit", minute: "2-digit" }
              )}`}</span>
            </p>
          )}
          <Button
            onClick={refreshArticleData}
            className="bg-primary text-primary-foreground hover:bg-primary/80 transition"
            disabled={isLoading}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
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
