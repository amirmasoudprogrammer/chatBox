import React from 'react';
import Image from "next/image";
import { FaCheckDouble } from "react-icons/fa6";


function CardUsers({data ,setChatPopup}) {
    return (
        <div className="flex group items-center transition transition-all justify-between rounded-lg w-[290px] mt-2 cursor-pointer h-[70px] hover:border pt-2 border-slate-200">
            <div className="flex items-start justify-start">
                <div className="ml-2 mb-2">
                    <Image className="rounded-lg" src={data.avatar ? "/image/image.jpg" : null} alt="image" width={54}
                           height={54}/>
                </div>
                <div className="flex flex-col items-start ml-2">
                    <span className="text-[18px] text-[#667085]">{data.name}</span>
                    <p className="text-[12px] text-[#667085]">{data.email}</p>
                </div>
            </div>
            <div onClick={() =>setChatPopup({show:true ,id:data.id})} className="hidden group-hover:block group-focus:block rounded-lg flex items-center m-auto justify-center text-center w-[34px] h-[34px] bg-[#2E90FA] mr-5 mt-2">
            <p className="pt-1">{data.id}</p>
            </div>
            <div className=" group-hover:hidden group-focus:hidden text-blue-500">
                <FaCheckDouble />

            </div>
        </div>

    );
}

export default CardUsers;