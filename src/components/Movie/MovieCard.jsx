import React from "react";
import { IMAGE_URL } from "../../constants/url";

export default function MovieCard({ movie, onClick }) {
  const poster = IMAGE_URL + movie.poster_path;
  return (
    <div className="flex flex-col items-start w-[190px] h-[359px] mr-8 mb-5 cursor-pointer
    max-[425px]:w-[140px]
    max-[425px]:h-[220px]
    max-[425px]:mb-20
    ">
      <img
        className="w-[182px] h-[273px] m-2.5 ml-0 rounded-[10px]"
        src={poster}
        alt={movie.title}
        onClick={() => onClick(movie)}
      />
      <a className="items-start text-[18px]
      max-[425px]:text-[16px]">{movie.title}</a>

      <div className="flex itmes-center justify-start w-[190px] h-[27px] relative self-start ml-0">
        <span className="text-[18px]
        max-[425px]:text-[16px]">{(movie.vote_average===10)?(movie.vote_average || 0).toFixed(0):(movie.vote_average || 0).toFixed(1)}</span>
        <img className="w-5 h-5 absolute left-[30px] bottom-[4px]
        max-[425px]:w-6
        max-[425px]:h-6" src="/src/assets/star.svg" alt="star" />
      </div>
    </div>
  );
}
