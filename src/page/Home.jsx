import React, { useState, useEffect } from "react";
import Header from "../components/header/header";
import MovieList from "../components/Movie/MovieList";
import MovieModal from "../components/Modal/MovieModal";
import { useMovies } from "../hook/useMovies";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const {
    movies,
    loadMore, 
    doSearch,
    searchQuery,
    loadPopular,
    isMain,
    loading
  } = useMovies();

  const navigate = useNavigate();
  const [selected, setSelected] = useState(false);
  const [selectedMovies, setSelectedMovies] = useState(null);
  const [showCount, setShowCount] = useState(8);

  useEffect(() => {
    if (!isMain) setShowCount(8);
  }, [isMain, movies]);

  const handleMore = () => {
    setShowCount(prev => prev + 8);
  };

  const visibleMovies = isMain ? movies : movies.slice(0, showCount);

  const onPosterClick = (movie) => {
    setSelectedMovies({
      ...movie,
      poster:`https://image.tmdb.org/t/p/original${movie.poster_path}`
      
    });
    setSelected(true);
    navigate(`/movie/${movie.id}`);
  };

  const closeModal = () => {
    setSelected(false);
    setSelectedMovies(null);
    navigate(`/`);
  };

  const goMain = async () => {
    await loadPopular();
  };

  return (
    <div className="bg-black h-full text-white ">
      {selected && <MovieModal movie={selectedMovies} onClose={closeModal} />}

      <Header onSearch={doSearch} goMain={goMain} />

      <main id="main" className="w-100% h-full m-auto flex flex-wrap justify-center ml-20 mt-5 mb-5">
        
        {isMain && <p className="w-[890px] h-9 text-2xl ml-2.5">지금 인기있는 영화</p>}
        {!isMain && (
          <p id="page_title" className="w-[890px] h-9 text-2xl ml-2.5">
            {searchQuery ? `"${searchQuery}" 검색결과` : "검색 결과"}
          </p>
        )}

        <MovieList movies={visibleMovies} onPosterClick={onPosterClick} />

        {!isMain && movies.length > showCount && (
          <div className="flex justify-center w-[90%]">
            <button className="w-[100%] h-[60px] mt-2.5 mb-5 bg-red-600 rounded-[10px] text-[20px] cursor-pointer border-none" onClick={handleMore}>
              더보기
            </button>
          </div>
        )}
      
        {isMain && movies.length > 0 && (
          <div className="flex justify-center w-[90%]
          mr-20
          min-[1440px]:w-[55%]
          min-[1440px]:mr-10">
            <button className="w-[100%] h-[60px] mt-2.5 mb-5 bg-red-600 rounded-[10px] text-[20px] cursor-pointer border-none
            " onClick={loadMore} disabled={loading}>
              {loading ? "로딩..." : "더 보기"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
