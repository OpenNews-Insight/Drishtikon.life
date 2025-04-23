
import React from 'react';
import { CloudSun } from 'lucide-react';

const WeatherWidget = () => {
  return (
    <div className="bg-[#202124] rounded p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <CloudSun className="h-12 w-12 text-yellow-400 mr-3" />
          <div>
            <div className="flex items-baseline">
              <span className="text-2xl font-medium">13°C</span>
            </div>
            <div className="text-xs text-gray-400">ঢাকা</div>
          </div>
        </div>
        <div className="text-xs text-gray-400 text-right">
          <div>উচ্চ: 18°</div>
          <div>নিম্ন: 11°</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
