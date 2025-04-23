
import React from 'react';
import { DiscoveryTopic } from '../types/discovery';
import PoliticalBiasMeter from './PoliticalBiasMeter';

interface NewsArticleProps {
  topic: DiscoveryTopic;
}

// Utility function to format time
const formatTimeAgo = (dateString: string) => {
  const now = new Date();
  const past = new Date(dateString);
  const diffInHours = Math.floor((now.getTime() - past.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'কিছুক্ষণ আগে';
  if (diffInHours < 24) return `${diffInHours} ঘন্টা আগে`;
  return `${Math.floor(diffInHours / 24)} দিন আগে`;
};

const unsplashImages = [
  "photo-1518770660439-4636190af475",
  "photo-1526374965328-7f61d4dc18c5",
  "photo-1488590528505-98d2b5aba04b",
  "photo-1461749280684-dccba630e2f6",
  "photo-1581091226825-a6a2a5aee158",
  "photo-1498050108023-c5249f4df085",
  "photo-1519389950473-47ba0277781c",
  "photo-1531297484001-80022131f5a1",
  "photo-1605810230434-7631ac76ec81",
];

const NewsArticle: React.FC<NewsArticleProps> = ({ topic }) => {
  const { question, summary, sources, category, bias, politicalBias, id, dateAdded } = topic;
  const imageUrl = `https://images.unsplash.com/${unsplashImages[parseInt(id, 36) % unsplashImages.length]}?auto=format&fit=crop&w=180&h=120&q=80`;
  
  const sourceLabels = sources.map(source => source.source).join(', ');
  const timeAgo = formatTimeAgo(dateAdded);

  return (
    <article className="border-b border-gray-700 pb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="md:w-44 w-full">
          <img 
            src={imageUrl} 
            alt={question}
            className="w-full h-auto object-cover rounded"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center mb-1">
            <img src={`https://www.google.com/s2/favicons?domain=${sources[0]?.url || 'https://example.com'}`} 
                alt={sources[0]?.source || ''} 
                className="w-4 h-4 mr-2" />
            <span className="text-xs text-gray-300">{sources[0]?.source || 'News Source'}</span>
          </div>
          
          <h3 className="text-lg font-medium mb-1">{question}</h3>
          <p className="text-sm text-gray-300 mb-2 line-clamp-2">{summary}</p>
          
          <div className="flex items-center text-xs text-gray-400">
            <span>{timeAgo}</span>
          </div>

          {politicalBias && (
            <div className="mt-3">
              <PoliticalBiasMeter bias={politicalBias} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default NewsArticle;
