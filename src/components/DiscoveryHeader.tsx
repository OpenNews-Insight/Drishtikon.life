
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import { Button } from './ui/button';
import { RefreshCw } from 'lucide-react';

const DiscoveryHeader: React.FC = () => {
  const { refreshTopics, lastRefreshed, isLoading } = useDiscovery();

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-card px-6 py-4 rounded-xl shadow-sm border border-border">
      <div>
        <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight text-primary">
          {/* Add Drishtikon logo (if you add a logo asset later) */}
          <span className="text-primary">Drishtikon</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover trending topics, questions & insights powered by AI
        </p>
      </div>
      <div className="flex items-center gap-3">
        {lastRefreshed && (
          <p className="text-xs text-muted-foreground">
            Last updated <span className="font-medium">{`${lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}</span>
          </p>
        )}
        <Button
          onClick={refreshTopics}
          className="bg-primary text-primary-foreground hover:bg-primary/80 transition"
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
