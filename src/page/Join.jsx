import Join from "../context/JoinContext";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/header";
export default function JoinPage(){
	const navigate = useNavigate();
	const goMain = ()=>{
		navigate("/");
	}

	return(
		<>
			<Header goMain={goMain}/>
			<Join>
				<Join.Title/>
				<Join.Form>
					<div className="w-100 h-75">

						<Join.Input
						name="nickname"
						type="text"
						placeholder="닉네임"
						/>

						<Join.Input
						name="genre"
						type="text"
						placeholder="선호장르(,로 구분)"
						/>

						<Join.Input
						name="email"
						type="email"
						placeholder="이메일"
						/>
						
						<Join.Input
						name="password"
						type="password"
						placeholder="비밀번호"
						/>
						
						<Join.PasswordConfirm/>
						
						<Join.PasswordError
						name="passwordConfirm"/>


						
					</div>
					<div className="flex justify-center gap-[1em] w-full">
						<Join.Submit 
						name="회원가입"
						type="submit"
						/>
						<Join.Submit
						name="로그인 화면으로"
						type="button"
						onClick={()=> navigate('/login')}
						/>
					</div>
					
				</Join.Form>
			
			</Join>
		</>
		
	)
}