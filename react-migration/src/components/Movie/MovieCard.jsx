import React from "react";
import { IMAGE_URL } from "../../constants/url";

export default function MovieCard({ movie, onClick }) {
  const poster = movie.poster_path ? IMAGE_URL + movie.poster_path : movie.poster;
  return (
    <div className="popularMovie_container">
      <img
        className="movie_poster"
        src={poster}
        alt={movie.title}
        onClick={() => onClick(movie)}
      />
      <a className="movie_name">{movie.title}</a>

      <div className="rating_container">
        <span className="rating">{(movie.vote_average===10)?(movie.vote_average || 0).toFixed(0):(movie.vote_average || 0).toFixed(1)}</span>
        <img className="star_icon" src="/src/assets/star.svg" alt="star" />
      </div>
    </div>
  );
}
