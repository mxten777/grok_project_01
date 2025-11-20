import React from 'react';
import type { MVP } from '../data/mvpList';

interface MVPCardProps {
  mvp: MVP;
  onClick: () => void;
}

const MVPCard: React.FC<MVPCardProps> = ({ mvp, onClick }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 cursor-pointer hover:shadow-2xl transition-shadow min-h-[500px] flex flex-col" onClick={onClick}>
      <img src={mvp.thumbnail} alt={mvp.title} className="w-full h-32 object-cover rounded-xl" />
      <h3 className="text-lg md:text-xl font-bold text-baikal-blue mt-2 line-clamp-3">{mvp.title}</h3>
      <p className="text-gray-600 dark:text-gray-300 line-clamp-4 flex-grow mt-2">{mvp.description}</p>
      <ul className="text-sm mt-2">
        {mvp.features.slice(0, 3).map((feature, idx) => (
          <li key={idx}>• {feature}</li>
        ))}
      </ul>
      <button className="mt-4 bg-neon text-white px-4 py-2 rounded-xl">Demo 보기</button>
    </div>
  );
};

export default MVPCard;