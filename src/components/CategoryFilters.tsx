
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import { Badge } from './ui/badge';
import { TopicCategory } from '../types/discovery';

const categoryLabels: Record<TopicCategory, string> = {
  technology: 'Tech & Science',
  science: 'Science',
  world: 'World',
  business: 'Finance',
  health: 'Health',
  entertainment: 'Arts & Entertainment',
};

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-primary/20 text-primary border border-primary',
  science: 'bg-discovery-soft-blue text-blue-200 border border-blue-800',
  world: 'bg-discovery-soft-green text-green-200 border border-green-700',
  business: 'bg-discovery-soft-orange text-orange-200 border border-orange-800',
  health: 'bg-discovery-soft-yellow text-amber-200 border border-amber-700',
  entertainment: 'bg-discovery-soft-gray text-gray-200 border border-gray-700',
};

const CategoryFilters: React.FC = () => {
  const { activeCategories, toggleCategory } = useDiscovery();

  // All available categories
  const allCategories: TopicCategory[] = [
    'technology', 'science', 'world', 'business', 'health', 'entertainment'
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center mb-2">
        <h2 className="text-md font-semibold text-foreground">Your Interests</h2>
        {activeCategories.length > 0 && (
          <button 
            className="text-xs ml-4 text-muted-foreground hover:text-primary underline"
            onClick={() => {
              // Clear all filters by toggling each active one
              activeCategories.forEach(cat => toggleCategory(cat));
            }}
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {allCategories.map(category => {
          const isActive = activeCategories.includes(category);
          const baseStyles = categoryColors[category];

          return (
            <Badge 
              key={category}
              className={`cursor-pointer px-4 py-2 rounded-full font-medium shadow-sm transition-all ${baseStyles} ${
                isActive 
                  ? 'bg-primary text-primary-foreground border-2 border-primary scale-105' 
                  : 'hover:bg-primary/10 hover:text-primary'
              }`}
              onClick={() => toggleCategory(category)}
            >
              {categoryLabels[category]}
            </Badge>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilters;
