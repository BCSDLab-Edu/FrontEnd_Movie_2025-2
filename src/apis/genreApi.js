const options = {
method: 'GET',
headers: {
	accept: 'application/json',
	Authorization: import.meta.env.VITE_API_KEY
}
};

export async function genreApi(){
	try{
		const res = await fetch('https://api.themoviedb.org/3/genre/movie/list?language=ko',options);
		const data = await res.json();
    return data;
	}
	catch(err){
		console.log(err);
	}

}