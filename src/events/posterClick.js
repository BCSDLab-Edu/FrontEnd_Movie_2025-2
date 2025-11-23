import { openModal } from "../render/openModal";
import { idChange } from "./idToGenre";

export async function clickPoster(){
	
	document.addEventListener("click", (e) => {
    if (e.target.classList.contains("movie_poster")) {
      const movieData = e.target.dataset;
			const ArrayData = movieData.genre_ids.split(",");
			
      openModal({
        title: movieData.title,
        overview: movieData.overview,
        poster: movieData.poster,
				ratingScore: movieData.rating_score,
				genres: ArrayData,
      });
    }
  });

	document.addEventListener("click", (e) => {
    if (e.target.id === "close_btn") {
      document.querySelector(".modal").close();
    }
  });
}