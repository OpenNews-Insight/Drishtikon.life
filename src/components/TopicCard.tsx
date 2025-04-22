
import React, { useState } from 'react';
import { DiscoveryTopic, TopicCategory } from '../types/discovery';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Link } from 'lucide-react';

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-primary/20 text-primary',
  science: 'bg-discovery-soft-blue text-blue-200',
  world: 'bg-discovery-soft-green text-green-200',
  business: 'bg-discovery-soft-orange text-orange-200',
  health: 'bg-discovery-soft-yellow text-amber-200',
  entertainment: 'bg-discovery-soft-gray text-gray-200',
};

interface TopicCardProps {
  topic: DiscoveryTopic;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const [expanded, setExpanded] = useState(false);
  const { question, summary, sources, category } = topic;

  // For better UX, create a shorter summary for collapsed view
  const shortSummary = summary.length > 140 
    ? summary.substring(0, 140).trim() + '...' 
    : summary;

  const categoryStyle = categoryColors[category] || 'bg-discovery-soft-gray text-gray-200';

  return (
    <Card className="h-full overflow-hidden animate-fade-in shadow-lg bg-card border border-border rounded-2xl hover:shadow-2xl transition-shadow duration-200">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-1">
          <Badge className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryStyle}`}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Badge>
        </div>
        <h3 className="text-lg font-bold leading-tight text-foreground">
          {question}
        </h3>
      </CardHeader>
      <CardContent className="pb-1">
        <p className="text-muted-foreground text-[0.97rem] leading-relaxed">
          {expanded ? summary : shortSummary}
        </p>
        {summary.length > 140 && (
          <button 
            onClick={() => setExpanded(!expanded)} 
            className="text-primary text-xs mt-1 font-semibold hover:underline focus:outline-none"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-start pt-2">
        <div className="text-xs font-semibold mb-2 text-foreground/80">Sources</div>
        <ul className="space-y-1 w-full">
          {sources.map((source, index) => (
            <li key={index} className="flex items-start gap-2 text-xs">
              <Link className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-primary" />
              <a 
                href={source.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:underline flex-grow"
              >
                {source.title}
                <span className="ml-1 text-muted-foreground">({source.source})</span>
              </a>
            </li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  );
};

export default TopicCard;
