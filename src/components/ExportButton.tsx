import React from 'react';
import { mvpList } from '../data/mvpList';

interface ExportButtonProps {
  filteredMVPs: typeof mvpList;
}

const ExportButton: React.FC<ExportButtonProps> = ({ filteredMVPs }) => {
  const exportToCSV = () => {
    const headers = ['ID', '제목', '카테고리', '기술스택', '난이도', '개발 기간', '데모 URL'];
    const rows = filteredMVPs.map(mvp => [
      mvp.id,
      mvp.title,
      mvp.category,
      mvp.techstack.join('; '),
      mvp.difficulty,
      mvp.developmentPeriod,
      mvp.demoUrl
    ]);

    const csvContent = [headers, ...rows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'mvps.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={exportToCSV}
      className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-colors"
    >
      📊 CSV 내보내기
    </button>
  );
};

export default ExportButton;