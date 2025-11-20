import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './components/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';
import { TrendCardSkeleton } from './components/Skeleton';

const Home = React.lazy(() => import('./pages/Home'));
const TrendDetail = React.lazy(() => import('./pages/TrendDetail'));
const MVPDetail = React.lazy(() => import('./pages/MVPDetail'));

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <Router>
          <Suspense fallback={<div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center"><TrendCardSkeleton /></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trend/:keyword" element={<TrendDetail />} />
              <Route path="/mvp/:id" element={<MVPDetail />} />
            </Routes>
          </Suspense>
        </Router>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
