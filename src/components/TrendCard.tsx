import React from 'react';
import type { Trend } from '../lib/ai';

interface TrendCardProps {
  trend: Trend;
  onClick: () => void;
}

const TrendCard: React.FC<TrendCardProps> = ({ trend, onClick }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 cursor-pointer hover:shadow-2xl transition-shadow min-h-[140px]" onClick={onClick}>
      <h3 className="text-lg md:text-xl font-bold text-baikal-blue line-clamp-2">{trend.keyword}</h3>
      <p className="text-gray-600 dark:text-gray-300 line-clamp-4 mt-2">{trend.summary}</p>
      <p className="text-sm mt-2">Sentiment: {trend.score > 0 ? 'Positive' : 'Negative'}</p>
    </div>
  );
};

export default TrendCard;