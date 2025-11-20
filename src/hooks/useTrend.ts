import { useState, useEffect } from 'react';
import { analyzeTrends } from '../lib/ai';
import type { Trend } from '../lib/ai';

export function useTrends() {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      const data = await analyzeTrends();
      setTrends(data);
      setLoading(false);
    };
    fetchTrends();
  }, []);

  return { trends, loading };
}