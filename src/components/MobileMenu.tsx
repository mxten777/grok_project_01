import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface MobileMenuProps {
  onFeedback?: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ onFeedback }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="md:hidden">
      <button
        onClick={toggleMenu}
        className="p-3 bg-baikal-blue text-white rounded-xl shadow-xl"
      >
        ☰
      </button>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={toggleMenu}>
          <div className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl z-50 p-4">
            <button onClick={toggleMenu} className="mb-4 text-xl">✕</button>
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-lg font-bold text-baikal-blue" onClick={toggleMenu}>홈</Link>
              <Link to="/trend/AI" className="text-lg" onClick={toggleMenu}>트렌드 예시</Link>
              <Link to="/mvp/1" className="text-lg" onClick={toggleMenu}>MVP 예시</Link>
              <div className="border-t pt-4">
                <button
                  onClick={() => {
                    // 다크모드 토글 로직
                    const isDark = document.documentElement.classList.contains('dark');
                    if (isDark) {
                      document.documentElement.classList.remove('dark');
                      localStorage.setItem('theme', 'light');
                    } else {
                      document.documentElement.classList.add('dark');
                      localStorage.setItem('theme', 'dark');
                    }
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-lg"
                >
                  다크모드 토글
                </button>
                <button
                  onClick={() => {
                    onFeedback?.();
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-lg mt-2"
                >
                  피드백 보내기
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;