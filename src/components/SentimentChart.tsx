import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SentimentChartProps {
  score: number;
}

const SentimentChart: React.FC<SentimentChartProps> = ({ score }) => {
  const data = [
    { name: 'Positive', value: score > 0 ? score * 100 : 0 },
    { name: 'Neutral', value: score === 0 ? 100 : 0 },
    { name: 'Negative', value: score < 0 ? Math.abs(score) * 100 : 0 },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 mt-4">
      <h3 className="text-lg font-bold text-baikal-blue mb-4">감성 분석 그래프</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#00BFFF" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentChart;