import NewsCardSmallSkeleton from "./NewsCardSmallSkeleton";

const InfiniteNewsGridSkeleton = ({ count = 6 }) => (
  <div className="w-full max-w-7xl mx-auto pb-8">
    <div className="grid grid-cols-1 gap-6 bg-secondary p-4 rounded-lg">
      {Array.from({ length: count }).map((_, idx) => (
        <NewsCardSmallSkeleton key={idx} />
      ))}
    </div>
    <div className="w-full flex justify-center py-8 my-10">
      <div className="h-6 w-6 rounded-full bg-muted animate-pulse" />
    </div>
  </div>
);

export default InfiniteNewsGridSkeleton;
