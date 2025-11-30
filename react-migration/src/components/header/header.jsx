import React from "react";
import SearchBar from "./searchBar";
import logo from "../../assets/logo.png";

export default function Header({ onSearch, goMain }) {
  return (
    <div className="top-bar">
      <div className="logo_container" onClick={goMain} style={{cursor: "pointer"}}>
        <img id="logo" src={logo} alt="logo" />
      </div>
      <SearchBar onSearch={onSearch} />
    </div>
  );
}
