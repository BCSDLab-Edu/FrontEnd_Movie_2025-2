import profile from "../../assets/profile.png"
export default function MainContainer(){
  const currentUser = localStorage.getItem("currentUserEmail");
  console.log(currentUser)
  const preferGenre = JSON.parse(localStorage.getItem(currentUser));
  console.log(preferGenre);
  return(
    <div className="w-250 h-97.5 bg-[#262626] mt-15 rounded-2xl">
      <div className="w-37.5 h-37.5 overflow-hidden mt-5 ml-5">
        <img src={profile} className="w-full h-full rounded-full"></img>
      </div>
      <div className="mt-2.5 ml-2.5">
        <p className="text-white text-[32px] font-bold ml-5 mt-3">{preferGenre.nickname}</p>
        <p className="text-white text-[32px] font-bold ml-5 mt-3">평가 영화 수</p>
        <p className="text-white text-[32px] font-bold ml-5 mt-3">선호 장르 : {preferGenre.genre}</p>
      </div>
      
    </div>
  )
}