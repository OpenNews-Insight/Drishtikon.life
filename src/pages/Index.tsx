
import React, { useEffect } from "react";
import { DiscoveryProvider } from "../contexts/DiscoveryContext";
import NewsHeader from "../components/NewsHeader";
import NewsNavigation from "../components/NewsNavigation";
import NewsFeed from "../components/NewsFeed";
import WeatherWidget from "../components/WeatherWidget";
import Footer from "../components/Footer";

const Index = () => {
  // Set page title
  useEffect(() => {
    document.title = "গুগল নিউজ | AI-Powered Discovery";
  }, []);

  return (
    <DiscoveryProvider>
      <div className="bg-[#121212] text-white min-h-screen">
        <NewsHeader />
        <div className="container max-w-7xl mx-auto px-2 py-0">
          <NewsNavigation />
          <div className="flex flex-col md:flex-row gap-6">
            <NewsFeed />
            <aside className="w-full md:w-80 space-y-4">
              <WeatherWidget />
              <div className="bg-[#202124] rounded p-4">
                <h3 className="text-base mb-3 border-b border-gray-700 pb-2">আপনার জন্য বাছাই করা</h3>
                <div className="space-y-4">
                  {/* For You content will be here */}
                </div>
              </div>
            </aside>
          </div>
        </div>
        <Footer />
      </div>
    </DiscoveryProvider>
  );
};

export default Index;
