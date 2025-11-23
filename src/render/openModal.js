import { genreApi } from "../apis/genreApi";
import { idChange } from "../events/idToGenre";
const modal = document.querySelector(".modal");

export async function openModal({title, overview, poster, ratingScore, genres}){
	const changeId = await idChange(genres);
	const modalImg = document.getElementById("modal_poster");
	const modalTitle = document.getElementById("modal_title");
	const modalOverview = document.getElementById("overview");
	const modalAverage = document.getElementById("rating_score");
	const modalGenre = document.getElementById("genre");
	modalImg.src = poster;
	modalTitle.textContent = title;
	modalOverview.textContent = overview;
	modalAverage.innerText = ratingScore;
	modalGenre.innerText = changeId;
	
	
	modal.showModal();
}