import { useState, useEffect, useCallback } from "react";
import { popularMovieApi } from "../api/popularMovieApi";
import { searchMovies } from "../api/searchMovieApi";
import { useNavigate } from "react-router-dom";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export function useMovies() {
  const [searchList, setSearchList] = useState([]);
  const [isMain, setIsMain] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  
  const popularQuery = useInfiniteQuery({
    queryKey: ['popularMovies'],
    queryFn: async ({ pageParam = 1 }) => {
      await new Promise((r) => setTimeout(r, 3000));
      return popularMovieApi(pageParam);
    },

    getNextPageParam: (lastPage, allPages) =>{
      if(lastPage.length === 0) return undefined;
      return allPages.length + 1;
    },
    enabled: isMain,
    suspense: true,
  });

  const popularMovies = popularQuery.data ? popularQuery.data.pages.flat() : [];

  const {data: searchData=[]} = useQuery({
    queryKey: ['searchMovies', searchQuery],
    queryFn: () => searchMovies(searchQuery),
    enabled: !!searchQuery,
    suspense: true,
  });

  const doSearch = async (query) => {
    setSearchQuery(query);
    setIsMain(false);
  };

  const goMain = ()=>{
    setIsMain(true);
    setSearchQuery("");
    navigate(`/`);
  }

  useEffect(() => {
  if (!searchQuery) return;
  setSearchList(searchData);
}, [searchData, searchQuery]);



  return {
    searchList,
    popularMovies,
    doSearch,
    searchQuery,
    isMain,
    goMain,
    fetchNextPage: popularQuery.fetchNextPage,
    hasNextPage: popularQuery.hasNextPage,
    isFetchingNextPage: popularQuery.isFetchingNextPage,
  };
}