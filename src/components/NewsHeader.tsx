
import React, { useState } from 'react';
import { Search, Settings, Menu, Bell } from 'lucide-react';
import { useDiscovery } from '../contexts/DiscoveryContext';

const NewsHeader = () => {
  const { language, setLanguage } = useDiscovery();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-[#202124] py-2 px-4 border-b border-gray-700">
      <div className="container max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Menu className="h-6 w-6 text-gray-400 mr-4" />
          <div className="flex items-center">
            <span className="text-[#4285F4] font-medium">G</span>
            <span className="text-[#EA4335] font-medium">o</span>
            <span className="text-[#FBBC05] font-medium">o</span>
            <span className="text-[#4285F4] font-medium">g</span>
            <span className="text-[#34A853] font-medium">l</span>
            <span className="text-[#EA4335] font-medium">e</span>
            <span className="text-white font-medium ml-2">News</span>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 mx-6">
          <div className="relative flex-1 max-w-2xl">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#303134] text-white rounded-full py-2 pl-10 pr-4 focus:outline-none"
              placeholder="বিষয়, পোস্টকোড এবং আরও কিছুর জন্য অনুসন্ধান করুন"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white">
            <Bell className="h-5 w-5" />
          </button>
          <button className="text-gray-400 hover:text-white">
            <Settings className="h-5 w-5" />
          </button>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-medium">T</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NewsHeader;
