import { useState } from "react"
import MovieList from "../Movie/MovieList";
import useMovieStore from "../../store/useMovieStore";

export default function MyMovies(){
  const {ratingMovies, heartMovies} = useMovieStore();
  //각각의 영화객체를 배열로 변환
  const heartedMovies = Object.values(heartMovies).map(v=>v.movie);
  const ratedMovies = Object.values(ratingMovies).map(v=>v.movie);
  const [isClick, setIsClick] = useState({
    vote:true,
    want:false,
  });


  return(
    <div className="w-250">
      <div className="max-w-full flex justify-start border border-b-white mt-10 mb-5">
        <button onClick={()=>{
          setIsClick((prev)=>({...prev, vote:true, want:false}))
        }} className={`text-white font-[24px] pb-2.5 cursor-pointer border-b-4 ${isClick.vote?'border-b-red-600':'border-b-black'}`}>평가한 영화</button>
        <button onClick={()=>{
          setIsClick((prev)=>({...prev, want:true, vote:false}))
        }} className={`text-white font-[24px] ml-5 pb-2.5 cursor-pointer border-b-4 ${isClick.want?'border-b-red-600':'border-b-black'}`}>보고싶은 영화</button>
      </div>
      {isClick.vote?(<MovieList movies={ratedMovies} />) :(<MovieList movies={heartedMovies} />)}

    </div>
  )
}