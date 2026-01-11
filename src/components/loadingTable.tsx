export default function LoadingTable() {
    const keys=[1,2,3,4,5,6,7,8];
    return (
        <div className='w-[1000px] max-[1000px]:w-full mx-auto max-[1000px]:mx-0 flex flex-wrap justify-left items-center'> 
            {keys.map((key:number)=>(
                <div 
                    className="w-[182px] h-[359px] max-[440px]:w-[140px] max-[440px]:h-[284px] text-left [&_*]:text-[18px] max-[440px]:[&_*]:text-[16px] m-[30px] bg-zinc-800"
                    key={key}
                >
                    <div className="w-full h-[273px] max-[440px]:h-[220px] rounded-[8px] bg-zinc-700">
                    </div>
                    <p className="h-[20px] max-[440px]:h-[14px] rounded-[5px] bg-zinc-600 m-[5px]"> </p>
                    <p className="h-[20px] max-[440px]:h-[14px] rounded-[5px] bg-zinc-600 m-[5px]"> </p>
                    <p className="h-[20px] max-[440px]:h-[14px] rounded-[5px] bg-zinc-600 m-[5px]"> </p>
                </div>
            ))}
            <p 
                className="text-[24px] font-[600] w-full !bg-zinc-800 p-[20px] rounded-[20px] text-center"
            >Loading ...</p>
        </div>
    );
};
