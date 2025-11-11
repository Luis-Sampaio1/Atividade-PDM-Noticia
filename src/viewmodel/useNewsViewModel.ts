import { useState, useEffect } from 'react';
import NewsService from '../model/services/NewsService';
import Article from '../model/entities/Article';

export function useNewsViewModel() {
  const [news, setNews] = useState<Article[]>([]);
  const [query, setQuery] = useState<string>('react native');
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const service = new NewsService();

  const loadNews = async (searchQuery: string, isRefresh: boolean = false) => {
    const effectiveQuery = searchQuery.trim() === '' ? 'news' : searchQuery;
    setLoading(!isRefresh);
    setRefreshing(isRefresh);
    setError(null);
    try {
      const articles = await service.getNews(effectiveQuery);
      setNews(articles);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadNews(query);
  }, [query]);

  const refresh = () => {
    loadNews(query, true);
  };

  return { news, loading, refreshing, error, query, setQuery, refresh };
}