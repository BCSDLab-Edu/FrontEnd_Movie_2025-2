import React, { useEffect, useState } from "react";
import star from "../../assets/star.svg";
import nostar from "../../assets/nostar.svg"
import { GENRE_MAP } from "../../utility/genre";

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;
	const [genreNames, setGenreNames] = useState([]);
  const [myRating, setMyRating] = useState(0);

  const rawGenres = movie.genre_ids || movie.genres || [];

	const ratingComment = (r) => {
    if (r === 0) return "완전 별로에요";
    if (r <= 2) return "별로에요";
    if (r === 3) return "보통이에요";
    return "최고에요!";
  };

	useEffect(() => {
    if (movie.genre_ids) {
      const names = movie.genre_ids.map(id => GENRE_MAP[id] || "알 수 없음");
      setGenreNames(names);
    }
  }, [movie]);

	useEffect(() => {
    const saved = localStorage.getItem(`rating_${movie.id}`);
    if (saved) setMyRating(Number(saved));
  }, [movie]);

  const handleRating = (r) => {
    setMyRating(r);
    localStorage.setItem(`rating_${movie.id}`, r);
  };

  return (
    <div className="modal_overlay">
      <div className="modal_container">
        <div className="modal_top">
          <h2 id="modal_title">{movie.title}</h2>
          <button id="close_btn" onClick={onClose}>x</button>
          <hr id="line" />
        </div>
        <div className="modal_main_container">
          <div className="poster_container">
            <img
              id="modal_poster"
              src={movie.poster || (movie.poster_path ? `https://image.tmdb.org/t/p/original${movie.poster_path}` : "")}
              alt={movie.title}
            />
          </div>
          <div className="explain_container">
            <div className="genre_container">
              <a id="genre">{genreNames.join(", ")}</a>
              <img src={star} id="modal_rating_star" alt="star" />
              <a id="rating_score">{(movie.vote_average || movie.ratingScore || 0).toFixed(1)}</a>
            </div>
            <div id="overview">{movie.overview}</div>

            <div className="my_rating_container">
              <a id="rating_text">내 별점</a>
              <div className="choice_rating">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={i <= myRating ? star : nostar}
                    className="my_star"
                    alt={`star_${i}`}
                    onClick={() => handleRating(i)}
                  />
                ))}
              </div>
              <a id="rating_result">{myRating}</a>
              <a id="rating_comment">{ratingComment(myRating)}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
