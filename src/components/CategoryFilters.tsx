
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import { Badge } from './ui/badge';
import { TopicCategory } from '../types/discovery';

const categoryLabels: Record<TopicCategory, string> = {
  technology: 'Technology',
  science: 'Science',
  world: 'World',
  business: 'Business',
  health: 'Health',
  entertainment: 'Entertainment',
};

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-discovery-purple-light text-discovery-purple-dark hover:bg-discovery-purple hover:text-white',
  science: 'bg-discovery-soft-blue text-blue-800 hover:bg-blue-600 hover:text-white',
  world: 'bg-discovery-soft-green text-green-800 hover:bg-green-600 hover:text-white',
  business: 'bg-discovery-soft-orange text-orange-800 hover:bg-orange-600 hover:text-white',
  health: 'bg-discovery-soft-yellow text-amber-800 hover:bg-amber-600 hover:text-white',
  entertainment: 'bg-discovery-soft-gray text-gray-800 hover:bg-gray-600 hover:text-white',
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
        <h2 className="text-lg font-medium">Filters</h2>
        {activeCategories.length > 0 && (
          <button 
            className="text-sm ml-4 text-gray-500 hover:text-discovery-purple"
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
              className={`cursor-pointer transition-colors ${baseStyles} ${
                isActive ? 'ring-2 ring-offset-1 ring-discovery-purple/50' : ''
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
