import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./page/Home";
import LoginPage from "./page/Login";
import JoinPage from "./page/Join";
import MyPage from "./page/myPage";
import "./App.css";


export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={ <Home /> } />
      <Route path="/search" element={<Home/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/join" element={<JoinPage/>}/>
      <Route path="/mypage" element={<MyPage/>}/>
    </Routes>
    </>

  );
}
