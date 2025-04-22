
import React from 'react';
import { Slider } from './ui/slider';

interface SentimentMeterProps {
  value: number; // -1 to 1 where -1 is negative, 0 is neutral, 1 is positive
}

const SentimentMeter: React.FC<SentimentMeterProps> = ({ value }) => {
  // Convert -1 to 1 range to 0 to 100 for slider
  const sliderValue = ((value + 1) / 2) * 100;
  
  // Determine color based on sentiment value
  const getColor = () => {
    if (value < -0.3) return 'bg-red-500';
    if (value > 0.3) return 'bg-green-500';
    return 'bg-amber-500';
  };

  // Determine label based on sentiment value
  const getLabel = () => {
    if (value < -0.3) return 'Negative';
    if (value > 0.3) return 'Positive';
    return 'Neutral';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>Negative</span>
        <span>Neutral</span>
        <span>Positive</span>
      </div>
      <div className="relative pt-1">
        <div className="overflow-hidden h-1.5 text-xs flex rounded bg-muted">
          <div
            style={{ width: `${sliderValue}%` }}
            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getColor()}`}
          ></div>
        </div>
        <div className="mt-1 text-right">
          <span className="text-xs font-semibold inline-block py-0.5 px-2 rounded-full text-primary-foreground bg-primary">
            {getLabel()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SentimentMeter;
