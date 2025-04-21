
import React from 'react';
import { Search } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description }) => {
  return (
    <div className="text-center py-16">
      <div className="mx-auto rounded-full bg-discovery-soft-gray p-4 w-16 h-16 flex items-center justify-center mb-4">
        <Search className="h-8 w-8 text-discovery-purple" />
      </div>
      <h3 className="text-xl font-medium text-gray-800">{title}</h3>
      <p className="text-gray-500 mt-2 max-w-md mx-auto">{description}</p>
    </div>
  );
};

export default EmptyState;
