import NewsCardSkeleton from "./NewsCardSkeleton";

const HomeTopSectionSkeleton = () => {
  return (
    <>
      <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground mt-2">
        আপনার ব্রিফিং
      </h1>

      <div className="grid grid-cols-1 grid-rows-5 md:grid-cols-8 md:grid-rows-2 bg-secondary gap-4 w-full max-w-7xl mx-auto my-4 rounded-lg min-h-sm p-4">
        <div className="row-span-1 col-span-1 md:row-span-2 md:col-span-4 md:col-start-3 md:row-start-1 order-1 md:order-none">
          <NewsCardSkeleton />
        </div>
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-1 order-2 md:order-none">
          <NewsCardSkeleton />
        </div>
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-1 order-3 md:order-none">
          <NewsCardSkeleton />
        </div>
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-1 md:row-start-2 order-4 md:order-none">
          <NewsCardSkeleton />
        </div>
        <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 md:col-start-7 md:row-start-2 order-5 md:order-none">
          <NewsCardSkeleton />
        </div>
      </div>
    </>
  );
};

export default HomeTopSectionSkeleton;
