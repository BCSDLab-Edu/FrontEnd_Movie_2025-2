import { IMAGE_URL } from "../constants/url";
import { useContext, createContext, useState, useEffect } from "react";

const ratingContext = createContext(null);
export default function RatingProvider({children}){
  const current = localStorage.getItem("currentUserEmail");
  const [ratingMovies, setRatingMovies] = useState(() => {
    const saved = localStorage.getItem(`ratingMovies-${current}`);
    if (!saved || saved === "undefined") return {};
    try {
      return JSON.parse(saved);
    } catch {
      return {};
    }
  });

  useEffect(()=>{
    localStorage.setItem(`ratingMovies-${current}`, JSON.stringify(ratingMovies));
  },[ratingMovies]);

  const addRating = (movie, id, rating)=>{
    setRatingMovies(prev => ({
    ...prev,
    [id]: {
      movie,
      rating
    }
  }));
    console.log("ratingMovies:",ratingMovies);
  }
  return(
    <ratingContext.Provider value={{ratingMovies, addRating}}>
      {children}
    </ratingContext.Provider>
  )
}

export function useRating(){
  const rating = useContext(ratingContext);
  return rating;
}