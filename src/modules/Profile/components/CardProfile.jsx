import React from 'react';
import Image from "next/image";
import { MdOutlineRemoveRedEye } from "react-icons/md";


function CardProfile({data}) {
    console.log(data)
    return (
        <div className="flex items-start justify-between w-[359px] h-[70px] border-b pt-2 border-slate-200">
            <div className="flex items-start justify-start">
                <div>
                    <Image className="rounded-lg" src={data.avatar ? "/image/image.jpg" : null} alt="image" width={54}
                           height={54}/>
                </div>
                <div className="flex flex-col items-start ml-2">
                    <span className="text-[18px] text-[#667085]">{data.name}</span>
                    <p className="text-[12px] text-[#667085]">{data.email}</p>
                </div>
            </div>
       <div className="flex items-center">
           <div
               className={`w-[70px] h-[42px] mr-3 ${data.role === "customer" ? "bg-[#D1FADF] text-[#039855]" : "bg-red-500 text-black"} cursor-pointer rounded-xl  text-sm text-center flex items-center justify-center`}>
               {data.role}
           </div>
           <div className="mr-2 text-black">
               <MdOutlineRemoveRedEye />

           </div>
       </div>
        </div>
    );
}

export default CardProfile;