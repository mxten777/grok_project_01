import React from 'react';
import type { MVP } from '../data/mvpList';

interface FerrisWheelProps {
  mvps: MVP[];
  onCardClick: (mvp: MVP) => void;
}

const FerrisWheel: React.FC<FerrisWheelProps> = ({ mvps, onCardClick }) => {
  const categories = [
    { name: 'AI', color: 'bg-blue-500' },
    { name: 'Finance', color: 'bg-green-500' },
    { name: 'Health', color: 'bg-red-500' },
    { name: 'Education', color: 'bg-purple-500' },
    { name: 'E-commerce', color: 'bg-yellow-500' },
    { name: 'Social', color: 'bg-pink-500' },
    { name: 'Productivity', color: 'bg-indigo-500' },
    { name: 'Gaming', color: 'bg-orange-500' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-2 gap-3">
        {categories.map((category) => {
          const mvpsInCategory = mvps.filter(m => m.category === category.name);
          return (
            <button
              key={category.name}
              className={`${category.color} text-white p-3 md:p-4 rounded-xl shadow-xl hover:shadow-2xl transition-shadow hover:scale-105 text-sm md:text-base`}
              onClick={() => onCardClick(mvpsInCategory[0])}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FerrisWheel;