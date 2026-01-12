import React, { useEffect, useState } from "react";
import star from "../../assets/star.svg";
import nostar from "../../assets/nostar.svg"
import { GENRE_MAP } from "../../utility/genre";
import heart from "../../assets/Heart.png"
import noHeart from "../../assets/noHeart.svg"
import useMovieStore from "../../store/useMovieStore";


export default function MovieModal({ movie, onClose }) {
  const {addRating, addHeart} = useMovieStore();
	const [genreNames, setGenreNames] = useState([]);
  const [myRating, setMyRating] = useState(0);
  const [isHeart, setIsHeart] = useState(false);

  if (!movie) return null;

	const ratingComment = (r) => {
    if (r > 0 && r <= 4) return "별로에요";
    if (r === 6) return "보통이에요";
    if (r === 8) return "좋아요";
    return "최고에요!";
  };

	useEffect(() => { // 장르 아이디를 이름으로 변환
    if (movie.genre_ids) {
      const names = movie.genre_ids.map(id => GENRE_MAP[id] || "알 수 없음");
      setGenreNames(names);
    }
  }, [movie]);

  useEffect(()=>{ // 사용자의 별점 및 하트 불러오기
    const saved = localStorage.getItem('movie-storage');
    if(saved){
      const parsed = JSON.parse(saved);
      const movieRating = parsed.state.ratingMovies[movie.id];
      const movieHeart = parsed.state.heartMovies[movie.id];

      if(movieRating){
        setMyRating(movieRating.rating);
      }
      if(movieHeart){
        setIsHeart(movieHeart.heart);
      }
    }
  }, [movie]);


  const handleRating = (movies,r) => { // 별점 업데이트
    setMyRating(r);
    addRating(movies,movies.id,r);
  };

  const handleHeart = (movies, h) => { // 하트 업데이트
    addHeart(movies,movies.id,h);
  }

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-[rgba(0,0,0,0.6)] z-250">
      <div className="w-250 h-180 rounded-[10px] border-none bg-[#212122] p-0 
      max-[768px]:w-185
      max-[768px]:h-136
      max-[430px]:w-97.5
      max-[430px]:h-120">
        <div className="flex justify-center items-center w-full h-12.5 relative flex-wrap border-b border-white">
          <h2 id="modal_title" className="text-white text-[18px]">{movie.title}</h2>
          <button id="close_btn" className="absolute right-2.5 top-2 text-white w-9 h-9 bg-[#383839] border-none rounded-[50px] p-0 text-[15px] cursor-pointer" onClick={onClose}>x</button>
        </div>
        <div className="flex ml-5 mt-6">
          <div className="w-90 h-140
          max-[452px]:hidden
          ">
            <img
              id="modal_poster"
              className="rounded-[10px] w-100% h-140 
              max-[768px]:h-100
              max-[768px]:w-65"
              src={movie.poster}
              alt={movie.title}
            />
          </div>
          <div className="flex flex-col ml-5 w-132.5 h-150
          ">
            <div className="mb-5 flex relative">
              <a id="genre" className="text-white mr-5">{genreNames.join(", ")}</a>
              <img src={star} id="modal_rating_star" 
              className="flex relative bottom-0.75 mr-0.75 top-0"
              alt="star" />
              <a id="rating_score" className="text-white">{(movie.vote_average || 0).toFixed(1)}</a>
              <button
                onClick={() => { // 클릭시 하트 토글 후 상태 저장
                  const next = !isHeart;
                  setIsHeart(next);
                  handleHeart(movie, next);
                }}
                className="absolute right-0"
              >
                <img
                  src={isHeart ? heart : noHeart}
                  alt="heart"
                  className="w-6 h-6"
                />
              </button>

            </div>
            <div id="overview" className="flex flex-wrap w-auto h-125 text-white text-[18px] 
            max-[768px]:h-70
            max-[768px]:w-95.75
            max-[430px]:w-81.5
            max-[430px]:h-58
            max-[430px]:text-[16px]">{movie.overview||"..."}</div>

            <div className="flex w-auto h-20 bg-[#383839] rounded-[10px] pl-5
            max-[768px]:w-95.75
            max-[430px]:w-81.5
            max-[430px]:h-16">
              <a id="rating_text" className="text-white text-[20px] flex items-center mr-5
              max-[768px]:text-[18px]
              max-[430px]:text-[16px]
              max-[430px]:w-12.5">내 별점</a>
              <div className="flex items-center mr-5">
                {[2, 4, 6, 8, 10].map((i) => (
                  <img
                    key={i}
                    src={i <= myRating ? star : nostar}
                    className="w-12 h-12
                    max-[768px]:w-8
                    max-[768px]:h-8"
                    alt={`star_${i}`}
                    onClick={() => handleRating(movie,i)}
                  />
                ))}
              </div>
              <a id="rating_result" className="text-white flex items-center text-[24px] mr-2.5
              max-[768px]:text-[20px]">{myRating}</a>
              <a id="rating_comment" className="text-white flex items-center text-[18px]
              max-[768px]:text-[14px]
              max-[430px]:hidden">{ratingComment(myRating)}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
