import { useCallback, useState } from 'react';
import { searchSongs } from '../services/youtube';

export function useYouTubeSearch() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const search = useCallback(async (query) => {
    if (!query?.trim()) return [];
    setIsLoading(true);
    setError('');
    try {
      const data = await searchSongs(query.trim());
      setResults(data);
      return data;
    } catch (err) {
      const message = err.message || 'Failed to search YouTube';
      setError(message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { results, isLoading, error, search };
}
