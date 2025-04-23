
import React from 'react';
import { PoliticalBias } from '../types/discovery';
import { BarChart } from 'lucide-react';

interface PoliticalBiasMeterProps {
  bias: PoliticalBias;
}

const PoliticalBiasMeter: React.FC<PoliticalBiasMeterProps> = ({ bias }) => {
  const biasColors: Record<PoliticalBias, string> = {
    'awami': 'bg-green-500',
    'bnp': 'bg-red-500',
    'jamat': 'bg-blue-500',
    'jashod': 'bg-yellow-500',
    'niropekkho': 'bg-gray-500',
    'secular': 'bg-purple-500'
  };

  const biasLabels: Record<PoliticalBias, string> = {
    'awami': 'আওয়ামী লীগ',
    'bnp': 'বিএনপি',
    'jamat': 'জামায়াত',
    'jashod': 'জাসদ',
    'niropekkho': 'নিরপেক্ষ',
    'secular': 'ধর্মনিরপেক্ষ'
  };

  const allBiases = Object.keys(biasLabels) as PoliticalBias[];

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center gap-2">
        <BarChart className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium text-foreground">রাজনৈতিক প্রবণতা</span>
      </div>
      <div className="space-y-1.5">
        {allBiases.map((biasType) => (
          <div key={biasType} className="flex items-center gap-2">
            <div className="w-24 text-xs text-muted-foreground">{biasLabels[biasType]}</div>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full ${biasColors[biasType]} ${bias === biasType ? 'w-full' : 'w-0'} 
                  transition-all duration-300`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PoliticalBiasMeter;
