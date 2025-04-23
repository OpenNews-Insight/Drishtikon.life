
import React from 'react';
import { PoliticalBias } from '../types/discovery';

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

  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        <div className={`h-3 w-3 rounded-full ${biasColors[bias]}`} />
        <span className="text-sm font-medium">{biasLabels[bias]}</span>
      </div>
    </div>
  );
};

export default PoliticalBiasMeter;
