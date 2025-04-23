
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';
import NewsArticle from './NewsArticle';
import { Skeleton } from './ui/skeleton';
import { ChevronRight } from 'lucide-react';

const NewsFeed = () => {
  const { visibleTopics, filteredTopics, isLoading } = useDiscovery();

  const mainHeading = "আপনার বিষয়";
  const subHeading = "বৃহস্পতি ১৮ এপ্রিল";

  if (isLoading) {
    return (
      <div className="flex-1 space-y-6 py-4">
        <div>
          <Skeleton className="h-9 w-56 mb-2" />
          <Skeleton className="h-5 w-32" />
        </div>
        
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="border-b border-gray-700 pb-6">
            <div className="flex gap-4">
              <Skeleton className="h-32 w-52 rounded" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (filteredTopics.length === 0) {
    return (
      <div className="flex-1 py-6">
        <h2 className="text-xl font-medium mb-1">{mainHeading}</h2>
        <p className="text-sm text-gray-400 mb-6">{subHeading}</p>
        <div className="bg-[#202124] p-8 rounded text-center">
          <p className="text-gray-300">কোন টপিক পাওয়া যায়নি, অনুগ্রহ করে ফিল্টার সামঞ্জস্য করুন বা নতুন বিষয়বস্তুর জন্য রিফ্রেশ করুন</p>
        </div>
      </div>
    );
  }

  return (
    <main className="flex-1 py-4">
      <div className="flex justify-between items-baseline mb-6">
        <div>
          <h2 className="text-xl font-medium mb-1">{mainHeading}</h2>
          <p className="text-sm text-gray-400">{subHeading}</p>
        </div>
        <a href="#" className="flex items-center text-sm text-[#4285F4] hover:underline">
          সেরা খবর <ChevronRight className="h-4 w-4" />
        </a>
      </div>

      <div className="space-y-6">
        {visibleTopics.map((topic) => (
          <NewsArticle key={topic.id} topic={topic} />
        ))}
      </div>
    </main>
  );
};

export default NewsFeed;
