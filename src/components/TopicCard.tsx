
import React, { useState } from 'react';
import { DiscoveryTopic, TopicCategory } from '../types/discovery';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Link, BarChart, TrendingUp } from 'lucide-react';
import SentimentMeter from './SentimentMeter';
import BiasMeter from './BiasMeter';

const categoryColors: Record<TopicCategory, string> = {
  technology: 'bg-blue-50 text-blue-700 border-blue-200',
  science: 'bg-purple-50 text-purple-700 border-purple-200',
  world: 'bg-green-50 text-green-700 border-green-200',
  business: 'bg-orange-50 text-orange-700 border-orange-200',
  health: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  entertainment: 'bg-pink-50 text-pink-700 border-pink-200',
  bengali: 'bg-teal-50 text-teal-700 border-teal-200',
};

interface TopicCardProps {
  topic: DiscoveryTopic;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const [expanded, setExpanded] = useState(false);
  const { question, summary, sources, category, sentiment, bias } = topic;

  // For better UX, create a shorter summary for collapsed view
  const shortSummary = summary.length > 140 
    ? summary.substring(0, 140).trim() + '...' 
    : summary;

  const categoryStyle = categoryColors[category] || 'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <Card className="h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200">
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

        <div className="flex items-center justify-between mt-4 gap-2">
          <div className="w-1/2">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">Sentiment</span>
            </div>
            <SentimentMeter value={sentiment || 0} />
          </div>
          <div className="w-1/2">
            <div className="flex items-center gap-2 mb-1">
              <BarChart className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">Bias</span>
            </div>
            <BiasMeter value={bias || 0} />
          </div>
        </div>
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
