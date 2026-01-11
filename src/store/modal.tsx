import {create} from 'zustand';

interface MovieDetailID {
    movie_detail_id: number | null,
    setMovieDetailId: Function
}
const useModal = create<MovieDetailID>(set=>({
    movie_detail_id: null,
    setMovieDetailId: (id: number)=>set({movie_detail_id: id}),
}))
export default useModal;