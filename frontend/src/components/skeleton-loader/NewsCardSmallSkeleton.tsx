const NewsCardSmallSkeleton = () => (
  <div className="w-full h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl flex flex-col">
    <div className="flex justify-between items-center gap-5 w-full">
      <div className="flex-grow">
        {/* Header */}
        <div className="p-4 pb-2">
          <div className="flex justify-between items-start mb-2">
            {/* Badge skeleton */}
            <div className="h-6 w-20 rounded-full bg-muted animate-pulse" />
          </div>
          {/* Title skeleton */}
          <div className="h-5 w-3/4 bg-muted rounded mb-2 animate-pulse" />
        </div>
        {/* Content */}
        <div className="px-4 pb-1">
          <div className="flex items-center justify-between mt-2 gap-2">
            <div className="flex items-center gap-2 mb-1">
              {/* Icon skeleton */}
              <div className="h-4 w-4 bg-muted rounded animate-pulse" />
              {/* Label skeleton */}
              <div className="h-4 w-16 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
      {/* Image skeleton */}
      <div className="h-full p-6 flex items-center">
        <div className="h-[100px] w-[100px] max-h-[150px] rounded-2xl bg-muted aspect-square animate-pulse" />
      </div>
    </div>
  </div>
);

export default NewsCardSmallSkeleton;
