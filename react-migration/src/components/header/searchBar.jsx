import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const onKeyDown = async (e) => {
    if (e.key === "Enter") {
      const q = value.trim();
      if (q) {
        await onSearch(q);
        setValue("");
      }
    }
  };

  return (
    <div className="search_container">
      <input
        id="input"
        type="text"
        placeholder="Search movies..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <button id="search_btn" onClick={() => { if(value.trim()) onSearch(value.trim()); }} />
    </div>
  );
}
