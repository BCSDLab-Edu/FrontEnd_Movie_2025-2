import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onPosterClick }) {
  return (
    <div className="movie_list_container">
      {movies.map((m, index) => (
        <MovieCard 
          key={`${m.id}-${index}`} 
          movie={m} 
          onClick={onPosterClick} 
        />
      ))}
    </div>
  );
}
