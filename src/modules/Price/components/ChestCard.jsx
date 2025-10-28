import React from 'react';
import {BiBriefcaseAlt2} from "react-icons/bi";
import {LuEye} from "react-icons/lu";

function ChestCard({data}) {
    return (
        <div className="w-full h-[125px]  mb-5 border-b p-1 border-b-[#EAECF0] flex justify-between">
            <div className="flex">
                <div className="w-[54px] h-[54px]  text-[#1570EF] flex items-center justify-center rounded-lg border border-[#D1E9FF] bg-[#D1E9FF]">
                    <BiBriefcaseAlt2 size={30}/>
                </div>
                <div className="ml-5">
                    <span className="text-[18px] text-[#667085] font-bold">{data.name}</span>
                    <div className="mt-1 flex">
                        <div className="flex flex-col items-start justify-start text-[12px] text-[#667085]">
                            <span className="mt-2">{data.email}</span>
                            <span className="mt-2">Dal: {data.role}</span>
                            <span className="mt-2">Eğitim seviyesi: Uzman</span>
                        </div>
                        <div className="flex flex-col items-start ml-10 justify-start text-[12px] text-[#667085]">
                            <span className="mt-2">Sicim: Matematik</span>
                            <span className="mt-2">İşbirliği zamanı: 1 yaşında</span>
                            <span className="mt-2">İşbirliği türü: Yarı zamanlı</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mr-5 text-xl text-[#667085]'>
                <LuEye/>

            </div>
        </div>

    );
}

export default ChestCard;