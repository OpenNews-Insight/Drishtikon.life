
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

  return (
    <div className="inline-flex items-center gap-2 bg-[#303134] px-2 py-1 rounded">
      <div className={`w-2 h-2 rounded-full ${biasColors[bias]}`}></div>
      <span className="text-xs text-gray-300">{biasLabels[bias]}</span>
    </div>
  );
};

export default PoliticalBiasMeter;
