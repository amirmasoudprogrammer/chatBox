"use client"
import React, {useState} from 'react';
import {useFetchProfile} from "@/features/Profile/hooks/useFetchProfile";
import ListProfile from "@/features/Profile/components/ListProfile";
import {Atom} from "react-loading-indicators";

function Profile(props) {
    const {data,error, loading} = useFetchProfile()
    const [activeId, setActiveId] = useState(null);


    return (
        <div className="w-[390px] h-[840px] rounded-xl mb-5 mt-5  shadow-md border border-slate-100 mr-5 overflow-hidden">
            <div className="flex items-center mt-4 ml-4">
                <p className="text-[#667085] whitespace-nowrap mr-3">Son talepler</p>
                <span className="flex-1 h-[1px] bg-[#EAECF0] mr-2"></span>
            </div>
            <div className="w-[360px] rounded-lg  ml-3   flex items-center w-[200px] my-2 ">
                {data.slice(0,4).map((item) => (
                    <div
                        key={item.id}
                        onClick={() => setActiveId(item.id)}
                        className={`first:rounded-l-lg border border-slate-100 last:rounded-r-lg cursor-pointer h-[48px] p-6 flex items-center justify-center transition-all duration-300 ease-in-out ${
                            activeId === item.id
                                ? "bg-[#FFFFFF] text-black scale-105"
                                : "bg-[#EAECF0] text-[#98A2B3]"
                        }`}
                    >
                        <span className="text-[12px]">{item.role}</span>
                    </div>


                ))}
            </div>
            <ListProfile data={data} loading={loading}/>
        </div>
    );
}

export default Profile;