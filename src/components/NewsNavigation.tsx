
import React from 'react';
import { useDiscovery } from '../contexts/DiscoveryContext';

const NewsNavigation = () => {
  const { activeCategory, setActiveCategory } = useDiscovery();

  const categories = [
    { id: 'home', name: 'হোম' },
    { id: 'following', name: 'আপনার জন্য' },
    { id: 'technology', name: 'বাংলাদেশ' },
    { id: 'world', name: 'বিশ্ব' },
    { id: 'business', name: 'অর্থনীতি' },
    { id: 'entertainment', name: 'বিনোদন' },
    { id: 'sports', name: 'খেলাধুলা' },
  ];

  return (
    <nav className="border-b border-gray-700">
      <div className="overflow-x-auto">
        <ul className="flex space-x-8 py-3">
          {categories.map((category) => (
            <li key={category.id}>
              <button
                onClick={() => setActiveCategory(category.id)}
                className={`px-1 py-1 text-sm whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'text-[#4285F4] border-b-2 border-[#4285F4] font-medium'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NewsNavigation;
