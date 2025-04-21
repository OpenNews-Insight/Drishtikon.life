
import React, { useState } from 'react';
import { DiscoveryTopic, TopicCategory } from '../types/discovery';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Link } from 'lucide-react';
import { Button } from './ui/button';

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-discovery-purple-light text-discovery-purple-dark',
  science: 'bg-discovery-soft-blue text-blue-800',
  world: 'bg-discovery-soft-green text-green-800',
  business: 'bg-discovery-soft-orange text-orange-800',
  health: 'bg-discovery-soft-yellow text-amber-800',
  entertainment: 'bg-discovery-soft-gray text-gray-800',
};

interface TopicCardProps {
  topic: DiscoveryTopic;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const [expanded, setExpanded] = useState(false);
  const { question, summary, sources, category } = topic;

  // For better UX, create a shorter summary for collapsed view
  const shortSummary = summary.length > 160 
    ? summary.substring(0, 160).trim() + '...' 
    : summary;

  const categoryStyle = categoryColors[category] || 'bg-discovery-soft-gray text-gray-800';

  return (
    <Card className="h-full overflow-hidden hover:shadow-md transition-shadow duration-300 animate-fade-in">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <Badge className={`mb-2 ${categoryStyle}`}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Badge>
        </div>
        <h3 className="text-lg font-semibold leading-tight">{question}</h3>
      </CardHeader>
      <CardContent className="pb-1">
        <p className="text-gray-600 text-sm">
          {expanded ? summary : shortSummary}
        </p>
        {summary.length > 160 && (
          <button 
            onClick={() => setExpanded(!expanded)} 
            className="text-discovery-purple text-sm mt-1 font-medium hover:underline focus:outline-none"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-start pt-2">
        <h4 className="text-sm font-medium mb-2">Sources</h4>
        <ul className="space-y-1 w-full">
          {sources.map((source, index) => (
            <li key={index} className="flex items-start gap-2 text-xs">
              <Link className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-discovery-purple" />
              <a 
                href={source.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-discovery-purple hover:underline flex-grow"
              >
                {source.title}
                <span className="text-gray-500 ml-1">({source.source})</span>
              </a>
            </li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  );
};

export default TopicCard;
