import {React, useState} from "react";
import SearchBar from "./searchBar";
import logo from "../../assets/logo.png";
import Toggle from "./toggle";


export default function Header({ onSearch, goMain }) {
  return (
    <div className="flex justify-between w-full relative pb-2.5 border-b border-white ">
      <div className="flex items-center gap-10 ml-3.75 mt-2.5 cursor-pointer" onClick={goMain} style={{cursor: "pointer"}}>
        <img className="w-32 h-5 mr-2.5" src={logo} alt="logo" />
      </div>
      <div className="w-92.25 flex mr-12">
        <SearchBar onSearch={onSearch}/>
        <Toggle />
      </div>
      

    </div>
  );
}
