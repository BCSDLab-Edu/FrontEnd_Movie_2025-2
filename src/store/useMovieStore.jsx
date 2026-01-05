import { create } from "zustand";
import { persist } from "zustand/middleware";

const useMovieStore = create(
  persist(
    (set)=>({
      ratingMovies: {},
      heartMovies: {},
      
      addRating: (movie, id, rating) =>{
        set((state)=>({
          ratingMovies: {
            ...state.ratingMovies,
            [id]: {
              movie,
              rating,
            }
          }
          
        }))
      },
      
      addHeart: (movie, id, heart)=>
        set((state)=>({
          heartMovies: {
            ...state.heartMovies,
            [id]: {
              movie,
              heart,
            }
          }
        })),
    }),
    {
      name: 'movie-storage',
    }
  )
)

export default useMovieStore;