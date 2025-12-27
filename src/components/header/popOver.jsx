import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext";

export default function PopOver(){
	const {isLogin, logout} = useAuth();
	const navigate = useNavigate();

  return(
		<div className="flex flex-col rounded-xl overflow-hidden w-26.75 h-24.75 bg-white text-black">
			<div className="absolute -top-2 left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 w-0 h-0 border-l-transparent border-r-transparent border-b-white"/>

			
			<button className="w-full h-1/2 text-lg font-bold hover:bg-gray-100 border-b" onClick={()=>{
				(!isLogin?navigate('/login'):navigate('/mypage'))
				}}>{!isLogin?"로그인":"마이페이지"}</button>

			<button className="w-full h-1/2 text-lg font-bold hover:bg-gray-100 border-b"
			onClick={()=>{
				if(!isLogin){
					navigate('/join');
				}
				else{
					navigate("/login");
					logout();
				}
			}}>{!isLogin?"회원가입":"로그아웃"}</button>
		</div>
	)
}