import React, { useEffect, useState } from "react";
import star from "../../assets/star.svg";
import nostar from "../../assets/nostar.svg"
import { GENRE_MAP } from "../../utility/genre";

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;
	const [genreNames, setGenreNames] = useState([]);
  const [myRating, setMyRating] = useState(0);

	const ratingComment = (r) => {
    if (r > 0 && r <= 4) return "별로에요";
    if (r === 6) return "보통이에요";
    if (r === 8) return "좋아요";
    return "최고에요!";
  };

	useEffect(() => {
    if (movie.genre_ids) {
      const names = movie.genre_ids.map(id => GENRE_MAP[id] || "알 수 없음");
      setGenreNames(names);
    }
  }, [movie]);

	useEffect(() => {
    const saved = localStorage.getItem(`rating_${movie.title}`);
    if (saved) setMyRating(Number(saved));
  }, [movie]);

  const handleRating = (r) => {
    setMyRating(r);
    localStorage.setItem(`rating_${movie.title}`, r);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-[rgba(0,0,0,0.6)] z-[1000]">
      <div className="w-[1000px] h-[720px] rounded-[10px] border-none bg-[#212122] p-0 
      max-[768px]:w-[740px] 
      max-[768px]:h-[544px]
      max-[425px]:w-[390px]
      max-[425px]:h-[480px]">
        <div className="flex justify-center items-center w-full h-[50px] relative flex-wrap border-b border-white">
          <h2 id="modal_title" className="text-white text-[18px]">{movie.title}</h2>
          <button id="close_btn" className="absolute right-2.5 top-2 text-white w-9 h-9 bg-[#383839] border-none rounded-[50px] p-0 text-[15px] cursor-pointer" onClick={onClose}>x</button>
        </div>
        <div className="flex ml-5 mt-6">
          <div className="w-[360px] h-[560px]
          max-[452px]:hidden
          ">
            <img
              id="modal_poster"
              className="rounded-[10px] w-100% h-[560px] 
              max-[768px]:h-[400px]
              max-[768px]:w-[260px]"
              src={movie.poster}
              alt={movie.title}
            />
          </div>
          <div className="flex flex-col ml-5 w-[530px] h-[600px]
          ">
            <div className="mb-5 flex relative">
              <a id="genre" className="text-white mr-5">{genreNames.join(", ")}</a>
              <img src={star} id="modal_rating_star" 
              className="flex relative bottom-[3px] mr-[3px] top-0"
              alt="star" />
              <a id="rating_score" className="text-white">{(movie.vote_average || 0).toFixed(1)}</a>
            </div>
            <div id="overview" className="flex flex-wrap w-auto h-[500px] text-white text-[18px] 
            max-[768px]:h-[280px]
            max-[768px]:w-[383px]
            max-[425px]:w-[326px]
            max-[425px]:h-[232px]
            max-[425px]:text-[16px]">{movie.overview||"..."}</div>

            <div className="flex w-auto h-20 bg-[#383839] rounded-[10px] pl-5
            max-[768px]:w-[383px]
            max-[425px]:w-[326px]
            max-[425px]:h-16">
              <a id="rating_text" className="text-white text-[20px] flex items-center mr-5
              max-[768px]:text-[18px]
              max-[425px]:text-[16px]
              max-[425px]:w-[50px]">내 별점</a>
              <div className="flex items-center mr-5">
                {[2, 4, 6, 8, 10].map((i) => (
                  <img
                    key={i}
                    src={i <= myRating ? star : nostar}
                    className="w-12 h-12
                    max-[768px]:w-8
                    max-[768px]:h-8"
                    alt={`star_${i}`}
                    onClick={() => handleRating(i)}
                  />
                ))}
              </div>
              <a id="rating_result" className="text-white flex items-center text-[24px] mr-2.5
              max-[768px]:text-[20px]">{myRating}</a>
              <a id="rating_comment" className="text-white flex items-center text-[18px]
              max-[768px]:text-[14px]
              max-[425px]:hidden">{ratingComment(myRating)}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
