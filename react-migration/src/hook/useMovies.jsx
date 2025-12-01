import { useState, useEffect, useCallback } from "react";
import { popularMovieApi } from "../api/popularMovieApi";
import { searchMovies } from "../api/searchMovieApi";

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [isMain, setIsMain] = useState(true);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

const loadPopular = useCallback(async () => {
    setLoading(true);
    const results = await popularMovieApi(1);
    setMovies(results); 
    setPage(1); 
    setIsMain(true);
    setLoading(false);
}, []);

  const loadMore = async () => {
    setLoading(true);
    const next = page + 1;
    const more = await popularMovieApi(next);
    setMovies(prev => [...prev, ...more]);
    setPage(next);
    setLoading(false);
  };

  const doSearch = async (query) => {
    setLoading(true);
    setSearchQuery(query);
    const results = await searchMovies(query);
    setMovies(results);
    setIsMain(false);
    setPage(1);
    setLoading(false);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      const results = await popularMovieApi(1);
      setMovies(results);
      setIsMain(true);
      setLoading(false);
    })();
  }, []);

  return {
    movies,
    loadMore,
    doSearch,
    searchQuery,
    loadPopular,
    isMain,
    loading
  };
}
