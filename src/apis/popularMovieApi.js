import {getPopularBaseUrl} from '../constants/url.js';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: import.meta.env.VITE_API_KEY
  }
};
export async function popularMovieApi(){
  try {
    const res = await fetch(getPopularBaseUrl(), options);
    const data = await res.json();``
    return data.results;
  } catch (err) {
    console.error(err);
  }
}
