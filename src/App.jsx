import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./page/Home";
import MovieModal from "./components/Modal/MovieModal";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={ <Home /> } >
        <Route path="/movie/:id" element={ <MovieModal /> } />
      </Route>
      <Route path="/search/:id" element={<Home/>}></Route>
    </Routes>
    
  );
}
