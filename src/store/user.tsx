import {create} from 'zustand';
import type { MovieDetail } from '../types/movie';

const useUser = create<any>(set=>({
    id: "",
    setId: (_id:string)=>set({id:_id}),
    name: "",
    setName: (_name:string)=>set({name:_name}),
    genres: new Array<string>,
    setGenres: (_genres_text:string)=>set({
        genres: _genres_text.split(',')
    }),
    voted_movies: new Array<MovieDetail>,
    voteMovie: (_movie: MovieDetail)=>{set((state: any)=>({
        voted_movies: [...state.voted_movies
            .filter((movie:MovieDetail)=>movie.id!==_movie.id),_movie]
    }))},
    wished_movies: [],
    wishOrDeleteMovie: (_movie: MovieDetail)=>{set((state: any)=>({
        wished_movies: (state.wished_movies.some((movie: MovieDetail)=>_movie.id===movie.id))
        ?state.wished_movies.filter((movie: MovieDetail)=>_movie.id!==movie.id)
        :[...state.wished_movies,_movie]
    }))},
    movie_detail: null,
    setMovieDetail: (_movie_id: number)=>{set(()=>{
        return null;
    })},
}));
export default useUser;
