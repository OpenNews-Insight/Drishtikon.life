
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import { Button } from './ui/button';
import { RefreshCw, Eye } from 'lucide-react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './ui/select';

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'bn', label: 'Bengali' },
];

const DiscoveryHeader: React.FC = () => {
  const { refreshTopics, lastRefreshed, isLoading, language, setLanguage } = useDiscovery();

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-card px-6 py-4 rounded-xl shadow-sm border border-border">
      <div className="flex items-center gap-3">
        <span className="inline-flex rounded-full bg-primary/10 p-2 mr-2">
          <Eye className="h-7 w-7 text-primary" aria-label="Drishtikon Emblem" />
        </span>
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-primary">
            Drishtikon
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Discover trending topics, questions &amp; insights powered by AI
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <div>
          <Select 
            value={language} 
            onValueChange={val => setLanguage(val)}
          >
            <SelectTrigger className="w-[120px] bg-background border">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {lastRefreshed && (
          <p className="text-xs text-muted-foreground">
            Last updated{" "}
            <span className="font-medium">{`${lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}</span>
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
