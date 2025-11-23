import { genreApi } from "../apis/genreApi";
export async function idChange(ids){
	const genreData = await genreApi();  
  const allGenres = genreData.genres;

  const numericIds = ids.map(id => Number(id));

  const genreNames = numericIds.map(id => {
    const found = allGenres.find(g => g.id === id);
    return found ? found.name : "알 수 없음";
  });

  return genreNames;  
}