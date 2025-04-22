
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import TopicCard from './TopicCard';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import EmptyState from './EmptyState';
import { ScrollArea } from './ui/scroll-area';

const TopicsGrid: React.FC = () => {
  const { visibleTopics, filteredTopics, isLoading, loadMore, hasMore } = useDiscovery();

  if (isLoading) {
    // Show skeleton loading state in horizontal scroll area
    return (
      <ScrollArea className="w-full py-1">
        <div className="flex gap-6 min-w-[600px]">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-full min-w-[340px] max-w-sm">
              <Skeleton className="h-[350px] w-full rounded-lg" />
            </div>
          ))}
        </div>
      </ScrollArea>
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
      <ScrollArea className="w-full py-1" style={{ maxWidth: '100vw' }}>
        <div className="flex gap-6 min-w-[600px]">
          {visibleTopics.map((topic) => (
            <div
              key={topic.id}
              className="min-w-[340px] max-w-sm"
              style={{ flex: "0 0 340px" }}
            >
              <TopicCard topic={topic} />
            </div>
          ))}
        </div>
      </ScrollArea>
      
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
