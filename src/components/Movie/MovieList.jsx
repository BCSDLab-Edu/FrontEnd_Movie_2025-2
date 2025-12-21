import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onPosterClick }) {
  return (
    <div className="w-[890px] h-full flex flex-wrap mt-5 mb-5 ">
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
