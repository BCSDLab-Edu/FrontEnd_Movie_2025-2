import { useState, useEffect, useCallback } from "react";
import { popularMovieApi } from "../api/popularMovieApi";
import { searchMovies } from "../api/searchMovieApi";

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [isMain, setIsMain] = useState(true);
  const [loading, setLoading] = useState(false);
  const [titleRendered, setTitleRendered] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const loadPopular = useCallback(async (initial = false) => {
    setLoading(true);
    const usePage = initial ? 1 : page;
    const results = await popularMovieApi(usePage);
    if (initial) {
      setMovies(results);
      setPage(1);
    } else {
      setMovies(prev => [...prev, ...results]);
    }
    setIsMain(true);
    setLoading(false);
  }, [page]);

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
    // initial load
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
    setMovies,
    loadMore,
    doSearch,
    searchQuery,
    loadPopular,
    isMain,
    loading,
    titleRendered,
    setTitleRendered,
  };
}
