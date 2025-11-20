import React, { useState } from 'react';
import RangeSlider from './RangeSlider';

interface SearchFilterProps {
  onFilter: (filters: { category: string; techstack: string; difficulty: string; developmentPeriod: string; scoreRange: number }) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ onFilter }) => {
  const [category, setCategory] = useState('');
  const [techstack, setTechstack] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [developmentPeriod, setDevelopmentPeriod] = useState('');
  const [scoreRange, setScoreRange] = useState(50);

  const handleFilter = () => {
    onFilter({ category, techstack, difficulty, developmentPeriod, scoreRange });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4 text-baikal-blue">검색 & 필터</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">분야 선택</option>
          <option value="AI">AI</option>
          <option value="Finance">Finance</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="E-commerce">E-commerce</option>
          <option value="Social">Social</option>
          <option value="Productivity">Productivity</option>
          <option value="Gaming">Gaming</option>
        </select>
        <select
          value={techstack}
          onChange={(e) => setTechstack(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">기술스택 선택</option>
          <option value="React">React</option>
          <option value="Vue">Vue</option>
          <option value="Node.js">Node.js</option>
          <option value="Python">Python</option>
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">난이도 선택</option>
          <option value="Easy">쉬움</option>
          <option value="Medium">중간</option>
          <option value="Hard">어려움</option>
        </select>
        <div className="col-span-2">
          <RangeSlider
            min={0}
            max={100}
            value={scoreRange}
            onChange={setScoreRange}
            label="점수 범위"
          />
        </div>
        <select
          value={developmentPeriod}
          onChange={(e) => setDevelopmentPeriod(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">개발 기간 선택</option>
          <option value="1 months">1개월</option>
          <option value="2 months">2개월</option>
          <option value="3 months">3개월</option>
          <option value="6 months">6개월</option>
        </select>
      </div>
      <button
        onClick={handleFilter}
        className="mt-4 bg-neon text-white px-6 py-3 rounded-xl hover:bg-opacity-80 transition-colors"
      >
        필터 적용
      </button>
    </div>
  );
};

export default SearchFilter;