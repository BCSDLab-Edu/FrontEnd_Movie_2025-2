import { BASE_URL } from "../constants/url";

export async function searchMovies(query) {
  const url =
    `${BASE_URL}search/movie?` +
    `language=ko-KR&query=${encodeURIComponent(query)}&page=1`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
    }
  });

  const data = await res.json();
  return data.results;
}
