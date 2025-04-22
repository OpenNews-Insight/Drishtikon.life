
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
  bengali: 'বাংলা', // Bengali language label
};

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-blue-50 text-blue-700 border border-blue-200',
  science: 'bg-purple-50 text-purple-700 border border-purple-200',
  world: 'bg-green-50 text-green-700 border border-green-200',
  business: 'bg-orange-50 text-orange-700 border border-orange-200',
  health: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  entertainment: 'bg-pink-50 text-pink-700 border border-pink-200',
  bengali: 'bg-teal-50 text-teal-700 border border-teal-200',
};

const CategoryFilters: React.FC = () => {
  const { activeCategories, toggleCategory } = useDiscovery();

  // All available categories
  const allCategories: TopicCategory[] = [
    'technology', 'science', 'world', 'business', 'health', 'entertainment', 'bengali'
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
