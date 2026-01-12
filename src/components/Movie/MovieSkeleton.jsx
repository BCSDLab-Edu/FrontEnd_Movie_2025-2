export default function MovieSkeleton() {
  return (
    <>
      <div className="flex justify-between w-full h-15 relative pb-2.5 border-b border-[#6d6c6c]">
        <div className="w-50 h-10 gap-10 ml-3.75 mt-2.5 bg-[#2a2a2a] rounded-lg animate-pulse"/>
        <div className="w-92.25 mt-2.5 mr-12 bg-[#2a2a2a] rounded-lg animate-pulse"/>
      </div>
      <div className="flex justify-center items-center flex-col">
        <div className="flex items-start w-225 h-15 mt-7 ml-5 mb-5 rounded-lg bg-black">
          <div className="w-50 h-15 rounded-lg bg-[#2a2a2a] animate-pulse"></div>
        </div>
        <div className="grid grid-cols-4 gap-4 w-225">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col">
              <div
              className="bg-[#2a2a2a] h-60 rounded-lg animate-pulse"/>
              <div className="w-15 h-5 mt-2.5 bg-[#2a2a2a] rounded-lg animate-pulse"/>
              <div className="w-5 h-5 mt-2.5 bg-[#2a2a2a] rounded-lg animate-pulse"/>
            </div>
          ))}
        </div>
      </div>
      
    </>
  );
}