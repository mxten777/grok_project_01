import React from 'react';

interface SkeletonProps {
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-gray-300 dark:bg-gray-700 rounded ${className}`}></div>
  );
};

export const TrendCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4">
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-3 w-full mb-1" />
    <Skeleton className="h-3 w-2/3" />
  </div>
);

export const MVPCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 min-h-[400px] flex flex-col">
    <Skeleton className="h-32 w-full rounded-xl mb-2" />
    <Skeleton className="h-6 w-3/4 mb-2" />
    <Skeleton className="h-4 w-full mb-1" />
    <Skeleton className="h-4 w-5/6 mb-4" />
    <Skeleton className="h-3 w-1/2 mb-1" />
    <Skeleton className="h-3 w-2/3 mb-4" />
    <Skeleton className="h-10 w-full rounded-xl" />
  </div>
);

export default Skeleton;