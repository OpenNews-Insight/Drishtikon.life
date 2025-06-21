import NewsCardSmallSkeleton from "./NewsCardSmallSkeleton";

const InfiniteNewsGridSkeleton = ({ count = 6 }) => (
  <div className="w-full max-w-7xl mx-auto pb-8">
    <div className="grid grid-cols-1 gap-6 bg-secondary p-4 rounded-lg">
      {Array.from({ length: count }).map((_, idx) => (
        <NewsCardSmallSkeleton key={idx} />
      ))}
    </div>
  </div>
);

export default InfiniteNewsGridSkeleton;
