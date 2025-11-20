import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MVPSkillsChart from '../components/MVPSkillsChart';
import { mvpList } from '../data/mvpList';

const MVPDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const mvp = mvpList.find(m => m.id === id);

  if (!mvp) return <p>MVP not found</p>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 font-pretendard">
      <button onClick={() => navigate(-1)} className="mb-4 bg-baikal-blue text-white px-4 py-2 rounded-xl">← 뒤로 가기</button>
      <button onClick={() => navigate(-1)} className="mb-4 bg-baikal-blue text-white px-4 py-2 rounded-xl">← 뒤로</button>
      <h1 className="text-3xl font-bold text-center text-baikal-blue mb-8">{mvp.title}</h1>
      <img src={mvp.thumbnail} alt={mvp.title} className="w-full h-64 object-cover rounded-2xl mb-4" />
      <p className="text-lg mb-4">{mvp.description}</p>
      <h2 className="text-2xl font-bold mb-4">핵심 기능</h2>
      <ul className="mb-4">
        {mvp.features.map((feature, idx) => (
          <li key={idx} className="text-lg">• {feature}</li>
        ))}
      </ul>
      <MVPSkillsChart features={mvp.features} />
      <h2 className="text-2xl font-bold mb-4">기술스택</h2>
      <p className="mb-4">{mvp.techstack.join(', ')}</p>
      <button className="bg-neon text-white px-6 py-3 rounded-2xl mr-4">데모 보기</button>
      <button className="bg-baikal-blue text-white px-6 py-3 rounded-2xl">커스터마이징 문의</button>
    </div>
  );
};

export default MVPDetail;