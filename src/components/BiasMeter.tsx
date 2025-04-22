
import React from 'react';

interface BiasMeterProps {
  value: number; // 0 to 1 where 0 is unbiased and 1 is highly biased
}

const BiasMeter: React.FC<BiasMeterProps> = ({ value }) => {
  // Convert 0-1 to percentage
  const percentage = value * 100;
  
  // Determine color based on bias value
  const getColor = () => {
    if (value < 0.3) return 'bg-green-500';
    if (value < 0.6) return 'bg-amber-500';
    return 'bg-red-500';
  };

  // Determine label based on bias value
  const getLabel = () => {
    if (value < 0.3) return 'Low Bias';
    if (value < 0.6) return 'Moderate';
    return 'High Bias';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>Unbiased</span>
        <span>Moderate</span>
        <span>Biased</span>
      </div>
      <div className="relative pt-1">
        <div className="overflow-hidden h-1.5 text-xs flex rounded bg-muted">
          <div
            style={{ width: `${percentage}%` }}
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

export default BiasMeter;
