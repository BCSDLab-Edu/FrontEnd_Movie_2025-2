import type { MovieDetail } from '../types/movie.js';
import {options, tmdb_url} from './tmdbConfig.jsx';

export default async function fetchMovieDetail(movie_id: number){
  if (!movie_id) return null;
  const detail_url = `${tmdb_url}/movie/${movie_id}?language=ko-KR`;
  const fetchMovieDetail = async (url: string) => {
    const response = await fetch(url, options);
    const result: MovieDetail = await response.json();
    return result;
  };
  const fetched_movie_detail: MovieDetail = await fetchMovieDetail(detail_url);
  console.log("fetched_movie_detail:", fetched_movie_detail);
  return fetched_movie_detail;
};
