import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const onKeyDown = async (e) => {
    if (e.key === "Enter") {
      const q = value.trim();
      if (q) {
        navigate(`/search?query=${encodeURIComponent(q)}`);
        await onSearch(q);
        setValue("");
        setExpanded(true);
      }
    }
  };

  return (
    <div className={`flex h-11 relative gap-2.5 mr-4 mt-2.5 transition-all duration-300
    ${expanded ? 'w-80' : "w-80 max-[430px]:w-12"}
    `}>
      <input
        className={`w-full pr-2.5 pl-2.5 bg-white rounded-md text-black ${expanded ? "placeholder-gray-400"
          : "max-[430px]:placeholder-transparent"} `}
        type="text"
        placeholder="Search movies..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => setExpanded(true)}
        onBlur={()=>{
          if(!value) setExpanded(false);
        }}
      />

      
      <button className="absolute w-6 h-6 top-2 bottom-1.5 right-2.5 bg-white bg-[url('./assets/search_button.png')] bg-cover border-none cursor-pointer" 
      onClick={() => { if(value.trim()) onSearch(value.trim())
      setExpanded(true);
      }}
      onBlur={()=>{
        if(!value) setExpanded(false);
      }} />
    </div>
  );
}