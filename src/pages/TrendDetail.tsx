import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MVPCard from '../components/MVPCard';
import SentimentChart from '../components/SentimentChart';
import { useRecommend } from '../hooks/useRecommend';
import { useTrends } from '../hooks/useTrend';
import { mvpList } from '../data/mvpList';

const TrendDetail: React.FC = () => {
  const { keyword } = useParams<{ keyword: string }>();
  const { trends } = useTrends();
  const { recommendation, loading, fetchRecommendation } = useRecommend(keyword || '');
  const navigate = useNavigate();

  const trend = trends.find(t => t.keyword === keyword);

  React.useEffect(() => {
    if (keyword) fetchRecommendation();
  }, [keyword]);

  const recommendedMVPs = recommendation ? mvpList.filter(m => recommendation.matchedMVPs.includes(m.id)) : [];

  const handleMVPCardClick = (mvp: any) => {
    navigate(`/mvp/${mvp.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 font-pretendard">
      <button onClick={() => navigate(-1)} className="mb-4 bg-baikal-blue text-white px-4 py-2 rounded-xl">← 뒤로 가기</button>
      <h1 className="text-3xl font-bold text-center text-baikal-blue mb-8">Trend: {keyword}</h1>
      {trend && <SentimentChart score={trend.score} />}
      <p className="text-lg mb-4">AI 요약: {recommendation?.reasoning}</p>
      <h2 className="text-2xl font-bold mb-4">추천 MVP</h2>
      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedMVPs.map((mvp) => (
            <MVPCard key={mvp.id} mvp={mvp} onClick={() => handleMVPCardClick(mvp)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendDetail;