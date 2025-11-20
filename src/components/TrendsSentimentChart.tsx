import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { useTrends } from '../hooks/useTrend';

const TrendsSentimentChart: React.FC = () => {
  const { trends } = useTrends();

  const data = [
    { name: 'Positive', value: trends.filter(t => t.score > 0).length, color: '#00FF00' },
    { name: 'Neutral', value: trends.filter(t => t.score === 0).length, color: '#FFFF00' },
    { name: 'Negative', value: trends.filter(t => t.score < 0).length, color: '#FF0000' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 mt-4">
      <h3 className="text-lg font-bold text-baikal-blue mb-4">전체 트렌드 감성 분포</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendsSentimentChart;