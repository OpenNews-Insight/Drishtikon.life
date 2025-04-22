
import React, { createContext, useState, useContext, useEffect } from 'react';
import { DiscoveryTopic, TopicCategory } from '../types/discovery';
import { mockTopics } from '../data/mockTopics';

interface DiscoveryContextProps {
  topics: DiscoveryTopic[];
  filteredTopics: DiscoveryTopic[];
  visibleTopics: DiscoveryTopic[];
  isLoading: boolean;
  lastRefreshed: Date | null;
  activeCategories: TopicCategory[];
  hasMore: boolean;
  refreshTopics: () => void;
  toggleCategory: (category: TopicCategory) => void;
  loadMore: () => void;
  language: string;
  setLanguage: (val: string) => void;
}

const DiscoveryContext = createContext<DiscoveryContextProps | null>(null);

export const useDiscovery = () => {
  const context = useContext(DiscoveryContext);
  if (!context) {
    throw new Error('useDiscovery must be used within a DiscoveryProvider');
  }
  return context;
};

interface DiscoveryProviderProps {
  children: React.ReactNode;
}

export const DiscoveryProvider: React.FC<DiscoveryProviderProps> = ({ children }) => {
  const [topics, setTopics] = useState<DiscoveryTopic[]>([]);
  const [filteredTopics, setFilteredTopics] = useState<DiscoveryTopic[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const [activeCategories, setActiveCategories] = useState<TopicCategory[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [language, setLanguage] = useState<string>('en');

  // Initial data fetch on mount
  useEffect(() => {
    fetchTopics();
  }, []);

  // Filter topics whenever active categories or language changes
  useEffect(() => {
    let filteredByLang = topics;
    if (language) {
      filteredByLang = topics.filter(topic => topic.language === language || !topic.language);
    }
    if (activeCategories.length === 0) {
      setFilteredTopics(filteredByLang);
    } else {
      setFilteredTopics(filteredByLang.filter(topic => activeCategories.includes(topic.category)));
    }
  }, [topics, activeCategories, language]);
  
  // Calculate visible topics based on filters and visible count
  const visibleTopics = filteredTopics.slice(0, visibleCount);

  // In a real app, this would fetch from an API
  const fetchTopics = async () => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Shuffle topics a bit to simulate refreshing content
      const shuffledTopics = [...mockTopics].sort(() => Math.random() - 0.5);
      setTopics(shuffledTopics);
      setLastRefreshed(new Date());
    } catch (error) {
      console.error('Error fetching topics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshTopics = () => {
    fetchTopics();
  };

  const toggleCategory = (category: TopicCategory) => {
    setActiveCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };
  
  const loadMore = () => {
    setVisibleCount(prev => prev + 3);
  };
  
  // Check if there are more topics to load
  const hasMore = visibleCount < filteredTopics.length;

  const value = {
    topics,
    filteredTopics,
    visibleTopics,
    isLoading,
    lastRefreshed,
    activeCategories,
    hasMore,
    refreshTopics,
    toggleCategory,
    loadMore,
    language,
    setLanguage
  };

  return (
    <DiscoveryContext.Provider value={value}>
      {children}
    </DiscoveryContext.Provider>
  );
};
