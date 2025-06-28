import NewsCardSkeleton from "./NewsCardSkeleton";
const CategoryNewsGridSkeleton = ({ hideSeeMore = false }) => (
  <>
    <div className="flex justify-between items-center gap-3 flex-wrap w-full ">
      <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground my-4">
        <span className="inline-block h-7 w-24 bg-muted rounded animate-pulse"></span>
      </h1>
      {!hideSeeMore && (
        <span className="h-9 w-32 rounded-lg bg-muted animate-pulse" />
      )}
    </div>
    <div className="grid grid-cols-1 grid-rows-11 md:grid-cols-11 md:grid-rows-4 gap-4 w-full max-w-7xl mx-auto mb-4 min-h-sm bg-secondary p-4 rounded-lg">
      <div className="row-span-2 col-span-1 md:row-span-2 md:col-span-5 md:col-start-1 md:row-start-1 order-1 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-5 md:col-start-1 md:row-start-3 order-2 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-5 md:col-start-1 md:row-start-4 order-3 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-1 order-4 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-2 order-5 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-3 order-6 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-6 md:row-start-4 order-7 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-1 order-8 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-2 order-9 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-3 order-10 md:order-none">
        <NewsCardSkeleton />
      </div>
      <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-3 md:col-start-9 md:row-start-4 order-11 md:order-none">
        <NewsCardSkeleton />
      </div>
    </div>
  </>
);

export default CategoryNewsGridSkeleton;
