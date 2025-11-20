import { useState } from 'react';
import { recommendMVPs } from '../lib/ai';
import type { Recommendation } from '../lib/ai';

export function useRecommend(keyword: string) {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchRecommendation = async () => {
    setLoading(true);
    const data = await recommendMVPs(keyword);
    setRecommendation(data);
    setLoading(false);
  };

  return { recommendation, loading, fetchRecommendation };
}