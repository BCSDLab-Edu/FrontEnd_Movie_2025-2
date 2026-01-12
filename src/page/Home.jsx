import { useState, useEffect } from "react";
import Header from "../components/header/header";
import MovieList from "../components/Movie/MovieList";
import MovieModal from "../components/Modal/MovieModal";
import { useMovies } from "../hook/useMovies";



export default function Home() {
  const {
    searchList,
    popularMovies,
    doSearch,
    searchQuery,
    isMain,
    goMain,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useMovies();


  const [selected, setSelected] = useState(false);
  const [selectedMovies, setSelectedMovies] = useState(null);
  const [showCount, setShowCount] = useState(8);

  useEffect(() => {
    if (!isMain) setShowCount(8);
  }, [isMain]);


  const handleMore = () => {
    setShowCount(prev => prev + 8);
  };

  const visibleMovies = isMain ? popularMovies : searchList.slice(0, showCount);

  const onPosterClick = (movie) => {
    setSelectedMovies({
      ...movie,
      poster:`https://image.tmdb.org/t/p/original${movie.poster_path}`
      
    });
    setSelected(true);
  };

  const closeModal = () => {
    setSelected(false);
    setSelectedMovies(null);
  };


  return (
    <div className="bg-black h-full w-full text-white ">
      {selected && <MovieModal movie={selectedMovies} onClose={closeModal} />}

      <Header onSearch={doSearch} goMain={goMain} />
      
      <main id="main" className="w-full h-full flex flex-col items-center mt-5 mb-5
      max-[770px]:ml-20
      ">
        
        <div className="w-222.5 mt-5 mb-5">
          {isMain && <p className="text-2xl">지금 인기있는 영화</p>}
          {!isMain && (
            <p id="page_title" className="w-222.5 h-9 text-2xl ml-2.5">
              {searchQuery ? `"${searchQuery}" 검색결과` : "검색 결과"}
            </p>
          )}
        </div>
          
          <MovieList movies={visibleMovies} onPosterClick={onPosterClick} />

          {!isMain && searchList.length > showCount && (
            <div className="w-222.5 py-10 flex justify-center">
              <button className="w-full h-15 bg-red-600 rounded-lg text-xl cursor-pointer border-none" onClick={handleMore}>
                더보기
              </button>
            </div>
          )}
        
          {isMain && hasNextPage && (
            <div className="w-222.5 py-10 flex justify-center
            min-[1440px]:w-[55%]
            min-[1440px]:mr-10">
              <button className="w-full h-15 bg-red-600 rounded-lg text-xl cursor-pointer border-none
              " onClick={()=>{
                fetchNextPage();
              }} disabled={!hasNextPage || isFetchingNextPage}>
                {isFetchingNextPage ? "로딩..." : "더 보기"}
              </button>
            </div>
          )}
        </main>
    </div>

    
  );
}
