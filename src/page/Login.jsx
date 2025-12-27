import Login from '../context/LoginContext.jsx';
import Header from '../components/header/header.jsx';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
	const navigate = useNavigate();
	
	const goMain = ()=>{
		navigate("/");
	}

  return (
		<>
			<Header goMain={goMain}/>
			<Login>
				<Login.Title>Login</Login.Title>
				<Login.Form>
					<Login.Input 
					name="email"
					type="email"
					placeholder="이메일"
					/>
					<Login.Input 
					name="password"
					type="password"
					placeholder="비밀번호"
					/>
					<div className="flex justify-center gap-[1em] w-full">
						<Login.Submit name="로그인"
						type="submit"/>
						<Login.Submit name="회원가입"
						type="button"
						onClick={() => navigate('/join')}
						/>
					</div>
				</Login.Form>

			</Login>
		</>
    
  )
}