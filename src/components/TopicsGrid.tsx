
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import TopicCard from './TopicCard';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import EmptyState from './EmptyState';

const TopicsGrid: React.FC = () => {
  const { visibleTopics, filteredTopics, isLoading, loadMore, hasMore } = useDiscovery();

  if (isLoading) {
    // Show skeleton loading state
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-full">
            <Skeleton className="h-[350px] w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }

  if (filteredTopics.length === 0) {
    return (
      <EmptyState 
        title="No topics found" 
        description="Try adjusting your filters or refresh for new content"
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleTopics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
      
      {hasMore && (
        <div className="flex justify-center mt-8">
          <Button 
            onClick={loadMore}
            variant="outline" 
            className="border-discovery-purple text-discovery-purple hover:bg-discovery-purple-light"
          >
            Load More
          </Button>
        </div>
      )}
    </>
  );
};

export default TopicsGrid;
