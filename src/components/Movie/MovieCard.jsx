import React from "react";
import { IMAGE_URL } from "../../constants/url";

export default function MovieCard({ movie, onClick }) {
  const poster = IMAGE_URL + movie.poster_path;
  return (
    <div className="flex flex-col items-start w-47.5 h-89.75 mr-8 mb-5 cursor-pointer
    max-[430px]:w-35
    max-[430px]:h-55
    max-[430px]:mb-20
    ">
      <img
        className="w-45.5 h-68.25 m-2.5 ml-0 rounded-[10px]"
        src={poster}
        alt={movie.title}
        onClick={() => onClick(movie)}
      />
      <a className="items-start text-[18px]
      max-[430px]:text-[16px] text-white">{movie.title}</a>

      <div className="flex itmes-center justify-start w-47.5 h-6.75 relative self-start ml-0">
        <span className="text-[18px] text-white
        max-[430px]:text-[16px]">{(movie.vote_average===10)?(movie.vote_average || 0).toFixed(0):(movie.vote_average || 0).toFixed(1)}</span>
        <img className="w-5 h-5 absolute left-7.5 bottom-1
        max-[430px]:w-6
        max-[430px]:h-6" src="/src/assets/star.svg" alt="star" />
      </div>
    </div>
  );
}
