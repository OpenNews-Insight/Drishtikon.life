
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import { Button } from './ui/button';
import { RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const DiscoveryHeader: React.FC = () => {
  const { refreshTopics, lastRefreshed, isLoading } = useDiscovery();

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-discovery-purple">Topic</span>Pulse
        </h1>
        <p className="text-gray-500 mt-1">
          Discover trending topics and insights from across the web
        </p>
      </div>
      <div className="flex items-center gap-3">
        {lastRefreshed && (
          <p className="text-sm text-gray-500">
            Last updated {formatDistanceToNow(lastRefreshed)} ago
          </p>
        )}
        <Button
          onClick={refreshTopics}
          className="bg-discovery-purple hover:bg-discovery-purple-dark"
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
    </header>
  );
};

export default DiscoveryHeader;
