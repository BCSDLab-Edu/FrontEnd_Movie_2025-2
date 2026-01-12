import MyPageHeader from "../components/header/myPageHeader";
import MainContainer from "../components/myData/mainMyPage";
import MyMovies from "../components/myData/myMovies";
import { useNavigate } from "react-router-dom";
export default function MyPage() {
  const navigate = useNavigate();
	const goMain = ()=>{
		navigate("/");
	}
  return(
    <>
    <MyPageHeader goMain={goMain}/>
    <div className="min-w-full flex flex-col items-center">
      <MainContainer/>
      <MyMovies/>
    </div>
    
    </>
    
  )
}