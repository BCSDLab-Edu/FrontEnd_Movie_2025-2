import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onPosterClick }) {
  return (
    <div className="max-w-222.5
        grid
        grid-cols-2
        md:grid-cols-4
        sm:grid-cols-3
        gap-6 ">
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
