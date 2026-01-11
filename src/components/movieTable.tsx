import type { Movie, MovieDetail } from '../types/movie.js';
import MoiveCard from './movieCard.tsx';

type MovieTableProps = {
    movies: Movie[] | MovieDetail[],
    show_more: boolean
    fetchNextPage: Function,
};
export default function MovieTable({movies,show_more,fetchNextPage}: MovieTableProps) {
    console.log("MovieTable movies:", movies);
    return (
    <>
        <div className='w-[1000px] max-[1000px]:w-full mx-auto max-[1000px]:mx-0 grid grid-cols-4 min-[440px]:max-[1000px]:grid-cols-3 max-[440px]:grid-cols-2 justify-left items-center'> 
            {movies.map((movie) => (
                <MoiveCard 
                    movie={movie} 
                    key={movie.id}
                />
            ))}  
        </div>
        <button
            onClick={()=>fetchNextPage()}
            className={`${show_more ? 'block' : 'hidden'} w-[920px] max-[920px]:w-full h-[60px] bg-red-500 rounded-[8px] m-[30px]`}
        >
            더보기
        </button>
    </>
    );
}
