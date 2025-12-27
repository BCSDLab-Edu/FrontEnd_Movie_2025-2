import { useState } from "react"
import PopOver from "./popOver";

export default function Toggle(){
	const [open, setOpen] = useState(false);
	
  return(
		<>
			<button onClick={()=>{setOpen(prev => !prev)}}
			className="bg-[url('./assets/myPageToggle.png')] w-9.25 h-9.25 rounded-b-full relative top-3 cursor-pointer"/>

			{open && (
			<div className="absolute top-20 right-3">
				<PopOver />
			</div>
			)}
		</>
		
	)
}