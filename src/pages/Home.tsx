import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import TrendCard from '../components/TrendCard';
import FerrisWheel from '../components/FerrisWheel';
import DarkModeToggle from '../components/DarkModeToggle';
import SearchFilter from '../components/SearchFilter';
import SearchBar from '../components/SearchBar';
import MobileMenu from '../components/MobileMenu';
import TrendsSentimentChart from '../components/TrendsSentimentChart';
import { TrendCardSkeleton } from '../components/Skeleton';
import { useToast } from '../components/ToastContext';
import ExportButton from '../components/ExportButton';
import FeedbackModal from '../components/FeedbackModal';
import { useTrends } from '../hooks/useTrend';
import { mvpList } from '../data/mvpList';

const Home: React.FC = () => {
  const { trends, loading } = useTrends();
  const [filteredMVPs, setFilteredMVPs] = useState(mvpList);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const displayedMVPs = useMemo(() => {
    let mvps = filteredMVPs;
    if (searchQuery) {
      mvps = mvps.filter(mvp =>
        mvp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mvp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mvp.features.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    return mvps;
  }, [filteredMVPs, searchQuery]);

  const handleFilter = (filters: { category: string; techstack: string; difficulty: string; developmentPeriod: string; scoreRange: number }) => {
    let filtered = mvpList;
    if (filters.category) {
      filtered = filtered.filter(mvp => mvp.category === filters.category);
    }
    if (filters.techstack) {
      filtered = filtered.filter(mvp => mvp.techstack.includes(filters.techstack));
    }
    if (filters.difficulty) {
      filtered = filtered.filter(mvp => mvp.difficulty === filters.difficulty);
    }
    if (filters.developmentPeriod) {
      filtered = filtered.filter(mvp => mvp.developmentPeriod === filters.developmentPeriod);
    }
    // scoreRange는 데모용, 실제 필터링 생략
    setFilteredMVPs(filtered);
    addToast(`필터 적용됨: ${filtered.length}개 MVP 표시`, 'success');
  };

  const handleTrendClick = (trend: any) => {
    navigate(`/trend/${trend.keyword}`);
  };

  const handleMVPCardClick = (mvp: any) => {
    navigate(`/mvp/${mvp.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-pretendard">
      <header className="fixed top-0 left-0 right-0 bg-gray-100 dark:bg-gray-900 z-30 p-2 md:p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MobileMenu onFeedback={() => setIsFeedbackOpen(true)} />
            <h1 className="text-lg md:text-3xl font-bold text-baikal-blue">VibeRadar</h1>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => setIsFeedbackOpen(true)}
              className="px-3 py-1 md:px-4 md:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base whitespace-nowrap"
            >
              피드백 보내기
            </button>
            <DarkModeToggle />
          </div>
        </div>
      </header>
      <main className="pt-16 md:pt-20 p-1 md:p-4">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">오늘의 트렌드 Top 10</h2>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, idx) => (
                <TrendCardSkeleton key={idx} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {trends.map((trend, idx) => (
                <TrendCard key={idx} trend={trend} onClick={() => handleTrendClick(trend)} />
              ))}
            </div>
          )}
          <TrendsSentimentChart />
        </section>
        <section className="mb-8">
          <SearchBar onSearch={setSearchQuery} placeholder="MVP 검색..." />
          <SearchFilter onFilter={handleFilter} />
          <div className="mt-4">
            <ExportButton filteredMVPs={displayedMVPs} />
          </div>
        </section>
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">MVP 카테고리 전시</h2>
          <FerrisWheel mvps={displayedMVPs} onCardClick={handleMVPCardClick} />
        </section>
      </main>
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        onSubmit={(_rating, _comment) => {
          addToast('피드백이 제출되었습니다. 감사합니다!', 'success');
          setIsFeedbackOpen(false);
        }}
      />
    </div>
  );
};

export default Home;