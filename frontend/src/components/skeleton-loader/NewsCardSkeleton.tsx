const NewsCardSkeleton = () => (
  <div className="h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl flex flex-col cursor-pointer">
    <div className="w-full">
      <div className="w-full aspect-video bg-muted animate-pulse" />
    </div>

    {/* Header Skeleton */}
    <div className="p-4 pb-2">
      <div className="flex justify-between items-start mb-2">
        {/* Badge Skeleton */}
        <div className="h-6 w-20 rounded-full bg-muted animate-pulse" />
      </div>
      {/* Title Skeleton */}
      <div className="h-5 w-3/4 bg-muted rounded mb-2 animate-pulse" />
    </div>

    {/* Content Skeleton */}
    <div className="px-4 pb-1">
      {/* Summary Skeleton */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-muted rounded animate-pulse" />
        <div className="h-4 w-5/6 bg-muted rounded animate-pulse" />
      </div>
      {/* Bias Skeleton */}
      <div className="flex items-center justify-between mt-4 gap-2">
        <div className="w-1/2">
          <div className="h-4 w-16 bg-muted rounded animate-pulse mb-2" />
        </div>
      </div>
    </div>

    {/* Footer Skeleton (for featured card) */}
    <div className="px-4 pt-2 pb-4">
      <div className="h-4 w-12 bg-muted rounded animate-pulse mb-2" />
      <ul className="space-y-1">
        <li className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 bg-muted rounded-full animate-pulse" />
          <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
        </li>
        <li className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 bg-muted rounded-full animate-pulse" />
          <div className="h-3 w-1/3 bg-muted rounded animate-pulse" />
        </li>
        <li className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 bg-muted rounded-full animate-pulse" />
          <div className="h-3 w-1/4 bg-muted rounded animate-pulse" />
        </li>
      </ul>
    </div>
  </div>
);

export default NewsCardSkeleton;
