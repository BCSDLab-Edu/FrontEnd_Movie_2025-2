import {useState,useEffect, Suspense} from 'react';
import {useSearchParams} from 'react-router-dom';
import fetchMovies from '../apis/fetchMovies.tsx';
import MovieTable from '../components/movieTable.tsx';
import MovieHeader from '../components/movieHeader.tsx';
import {useSuspenseInfiniteQuery, type InfiniteData} from '@tanstack/react-query';
import type { MovieAPISuccess } from '../types/movie';
import LoadingTable from '../components/loadingTable.tsx';

function QueryTable({query}:{query:string}) {
    const {data, fetchNextPage, hasNextPage,}=useSuspenseInfiniteQuery<MovieAPISuccess, Error, InfiniteData<MovieAPISuccess,number>,string[],number>({
        queryKey: [query],
        queryFn: ({pageParam})=>fetchMovies(query,pageParam),
        initialPageParam:1,
        getNextPageParam: (last: MovieAPISuccess)=>(
            (last.page===last.total_pages)?last.page+1:undefined
        ),
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 10,
    });
    return (
        <MovieTable
            movies={data?.pages.flatMap(page=>page.results)??[]}
            show_more={hasNextPage}
            fetchNextPage={fetchNextPage}
        />
    );
}
export default function MoviePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query,setQuery]=useState<string>("");
    useEffect(()=>{
        setQuery(searchParams.get("query") || "");
    },[searchParams]);
    return (
    <>
        <MovieHeader/>
        <p className={`text-[36px] font-[600] text-left w-[1000px] max-[1000px]:w-full p-[30px]`}>
            {(query==="")?`지금 인기있는 영화`:`"${query}" 검색 결과`}
        </p>
        <Suspense fallback={<LoadingTable/>}>
            <QueryTable query={query}/>
        </Suspense>
    </>
    );
}
