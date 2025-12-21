import { useState, useEffect, useCallback } from "react";
import { popularMovieApi } from "../api/popularMovieApi";
import { searchMovies } from "../api/searchMovieApi";
import { useNavigate } from "react-router-dom";

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [isMain, setIsMain] = useState(true);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

const loadPopular = useCallback(async () => {
    setLoading(true);
    const results = await popularMovieApi(1);
    setMovies(results); 
    setPage(1); 
    setIsMain(true);
    setLoading(false);
    navigate(`/`);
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
    navigate(`/search/${query}`);
  };

  useEffect(() => {
    loadPopular();
  }, [loadPopular]);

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
