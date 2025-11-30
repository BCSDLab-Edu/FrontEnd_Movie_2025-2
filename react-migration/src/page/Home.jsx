import React, { useState, useEffect } from "react";
import Header from "../components/header/header";
import MovieList from "../components/Movie/MovieList";
import MovieModal from "../components/Modal/MovieModal";
import { useMovies } from "../hook/useMovies";

export default function Home() {
  const {
    movies,
    loadMore,      // 메인 화면용 더보기
    doSearch,
    searchQuery,
    loadPopular,
    isMain,
    loading,
    titleRendered,
    setTitleRendered
  } = useMovies();

  const [selected, setSelected] = useState(null);
  const [showCount, setShowCount] = useState(8);

  // 검색 전환될 때 8개로 초기화
  useEffect(() => {
    if (!isMain) setShowCount(8);
  }, [isMain, movies]);

  const handleMore = () => {
    setShowCount(prev => prev + 8);
  };

  const visibleMovies = isMain
    ? movies
    : movies.slice(0, showCount);

  const onPosterClick = (movie) => {
    setSelected({
      ...movie,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
        : movie.poster
    });
  };

  const closeModal = () => setSelected(null);

  const goMain = async () => {
    await loadPopular(true);
    setTitleRendered(false);
    // 검색어도 초기화
  };

  return (
    <div>
      {selected && <MovieModal movie={selected} onClose={closeModal} />}

      <Header onSearch={doSearch} goMain={goMain} />
      <hr />

      <main id="main" className="main_container">
        
        {/* 타이틀 */}
        {isMain && !titleRendered && <p id="page_title">지금 인기있는 영화</p>}
        {!isMain && !titleRendered && (
          <p id="page_title">
            {searchQuery ? `"${searchQuery}" 검색결과` : "검색 결과"}
          </p>
        )}

        {/* 영화 목록 */}
        <div className="movies_grid">
          <MovieList movies={visibleMovies} onPosterClick={onPosterClick} />
        </div>

        {/* ⭐ 검색 전용 더보기 */}
        {!isMain && movies.length > showCount && (
          <div className="btn_container">
            <button className="plus_btn" onClick={handleMore}>
              더보기
            </button>
          </div>
        )}

        {/* ⭐ 메인 화면 더보기 (검색일 땐 숨김) */}
        {isMain && movies.length > 0 && (
          <div className="btn_container">
            <button className="plus_btn" onClick={loadMore} disabled={loading}>
              {loading ? "로딩..." : "더 보기"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
