import React,{useState} from "react";
import useUser from "../store/user";
import {useNavigate} from "react-router-dom";
import MovieHeader from "../components/movieHeader.tsx";

export default function LoginPage() {
    const navigate=useNavigate();
    const user=useUser();
    const [id,setId]=useState("");
    const [pw,setPw]=useState("");
    const handlerInputId=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setId(e.target.value);
    }
    const handlerInputPw=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setPw(e.target.value);
    }
    const handlerLogin=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        user.setId(id);
        navigate(`/mypage`);
    }
    const handlerSignUp=(e: React.MouseEvent)=>{
        navigate(`/signup`);
    }
    return (
    <>
        <MovieHeader/>
        <form
            onSubmit={handlerLogin}
            className={`w-[1000px] max-[1000px]:w-[90%] p-[10px] my-[10px] bg-zinc-800 rounded-[10px] [&_*]:bg-zinc-800 [&_*]:m-[4px] [&_input]:bg-white [&_input]:text-black [&_button]:bg-red-600 [&_button]:p-[10px] [&_button]:rounded-[10px] [&_label]:inline-block [&_label]:w-[80px]`}
        >
            <h1 
                className={`text-[20px] font-[600] my-[5px]`}
            > 로그인 </h1>
            <label>아이디 </label>
            <input 
                type="text" 
                value={id}
                onChange={handlerInputId}
            /><br/>
            <label>비밀번호</label>
            <input 
                type="password" 
                value={pw}
                onChange={handlerInputPw}
            /><br/>
            <button type="submit"> 로그인 </button>
            <button 
                type="button"
                onClick={handlerSignUp}
            > 회원 가입 </button>
        </form>
    </>
    )
}
