import { BASE_URL } from "../constants/url";

export async function popularMovieApi(page = 1) {
  try {
    const res = await fetch(
      `${BASE_URL}movie/popular?language=ko-KR&page=${page}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
					Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
        }
      }
    );
    const data = await res.json();
    return data.results
  } catch (err) {
    console.error(err);
  }
}
