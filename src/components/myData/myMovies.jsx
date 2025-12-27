import { useState } from "react"
import MovieList from "../Movie/MovieList";
import { useRating } from "../../context/RatingContext";
export default function MyMovies(){
  const {ratingMovies} = useRating();
  const movies = Object.values(ratingMovies).map(v=>v.movie);
  const [isClick, setIsClick] = useState({
    vote:true,
    want:false,
  });

  return(
    <div className="w-250">
      <div className="max-w-full flex justify-start border border-b-white mt-10">
        <button onClick={()=>{
          setIsClick((prev)=>({...prev, vote:true, want:false}))
        }} className={`text-white font-[24px] pb-2.5 cursor-pointer border-b-4 ${isClick.vote?'border-b-red-600':'border-b-black'}`}>평가한 영화</button>
        <button onClick={()=>{
          setIsClick((prev)=>({...prev, want:true, vote:false}))
        }} className={`text-white font-[24px] ml-5 pb-2.5 cursor-pointer border-b-4 ${isClick.want?'border-b-red-600':'border-b-black'}`}>보고싶은 영화</button>
      </div>
      {movies.length===0?(<p className="text-white mt-10">아직 평가한 영화가 없습니다</p>)
      :(<MovieList movies={movies} />)}
      
    </div>
  )
}