import {React, useState} from "react";
import SearchBar from "./searchBar";
import logo from "../../assets/logo.png";

export default function Header({ onSearch, goMain }) {
  return (
    <div className="flex justify-between relative pb-2.5 border-b border-#FFFFFF ">
      <div className="flex items-center gap-10 ml-[15px] mt-2.5 cursor-pointer" onClick={goMain} style={{cursor: "pointer"}}>
        <img className="w-32 h-5 mr-2.5" src={logo} alt="logo" />
      </div>
      <SearchBar onSearch={onSearch} />
    </div>
  );
}
