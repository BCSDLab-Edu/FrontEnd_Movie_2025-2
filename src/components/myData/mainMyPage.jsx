import profile from "../../assets/profile.png"
import useAuthStore from "../../store/useAuthStore";
import useMovieStore from "../../store/useMovieStore";

export default function MainContainer(){
  //현재 로그인한 유저 이메일
  const user = useAuthStore((state)=>state.user);
  const {ratingMovies} = useMovieStore();
  // 평가한 영화 객체를 배열로 변환
  const ratedMovies = Object.values(ratingMovies).map(v=>v.movie); 
  //현재 유저의 정보 불러오기
  const myData = (JSON.parse(localStorage.getItem(user)) || {});

  return(
    <div className="w-250 h-97.5 bg-[#262626] mt-15 rounded-2xl">

      <div className="w-37.5 h-37.5 overflow-hidden mt-5 ml-5">
        <img src={profile} className="w-full h-full rounded-full"></img>
      </div>
      <div className="mt-2.5 ml-2.5">
        <p className="text-white text-[32px] font-bold ml-5 mt-3">{myData.nickname}</p>
        <p className="text-white text-[32px] font-bold ml-5 mt-3">평가 영화 수 : {ratedMovies.length}</p>
        <p className="text-white text-[32px] font-bold ml-5 mt-3">선호 장르 : {myData.genre}</p>
      </div>
      
    </div>
  )
}