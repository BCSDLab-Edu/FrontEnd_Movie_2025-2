import React, { useState } from "react";
import {useNavigate} from "react-router-dom";
import useUser from "../store/user.jsx"
import MovieHeader from "../components/movieHeader.tsx";

export default function SignupPage() {
    const navigate=useNavigate();
    const user=useUser();
    const [id,setId]=useState("");
    const [pw,setPw]=useState("");
    const [name,setName]=useState("");
    const [genres,setGenres]=useState("");
    const handlerInputId=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setId(e.target.value);
    }
    const handlerInputPw=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setPw(e.target.value);
    }
    const handlerInputName=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setName(e.target.value);
    }
    const handlerInputGenres=(e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        setGenres(e.target.value);
    }
    const handlerSignUp=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        user.setId(id);
        user.setName(name);
        user.setGenres(genres);
        navigate(`/mypage`);
    }
    return (
    <>
        <MovieHeader/>
        <form
            onSubmit={handlerSignUp}
            className={`w-[1000px] max-[1000px]:w-[90%] p-[10px] my-[10px] bg-zinc-800 rounded-[10px] [&_*]:bg-zinc-800 [&_*]:m-[4px] [&_input]:bg-white [&_input]:text-black [&_button]:bg-red-600 [&_button]:p-[10px] [&_button]:rounded-[10px] [&_label]:inline-block [&_label]:w-[100px]`}
        >
            <h1 
                className={`text-[20px] font-[600] my-[5px]`}
            > 회원 가입 </h1>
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
            <label>닉네임</label>
            <input 
                type="text"
                value={name}
                onChange={handlerInputName}
            /><br/>
            <label>원하는 장르</label>
            <input 
                type="text"
                value={genres}
                onChange={handlerInputGenres}
            /><br/>
            <button type="submit"> 회원 가입 </button>
        </form>
    </>
    )
}
