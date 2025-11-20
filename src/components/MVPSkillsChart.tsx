import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

interface MVPSkillsChartProps {
  features: string[];
}

const MVPSkillsChart: React.FC<MVPSkillsChartProps> = ({ features }) => {
  const data = features.map((feature) => ({
    skill: feature.length > 10 ? feature.substring(0, 10) + '...' : feature,
    value: Math.floor(Math.random() * 100) + 20, // Mock value
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 mt-4">
      <h3 className="text-lg font-bold text-baikal-blue mb-4">기능 레이더 차트</h3>
      <ResponsiveContainer width="100%" height={200}>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="skill" />
          <PolarRadiusAxis />
          <Radar name="Skill" dataKey="value" stroke="#00BFFF" fill="#00BFFF" fillOpacity={0.3} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MVPSkillsChart;