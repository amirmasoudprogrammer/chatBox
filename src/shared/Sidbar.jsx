"use client"
import React, {useEffect, useState} from "react";
import {RiGovernmentLine} from "react-icons/ri";
import {MdDashboard} from "react-icons/md";
import {FaRegUser} from "react-icons/fa";
import {RiAccountPinBoxLine} from "react-icons/ri";
import {GoBriefcase} from "react-icons/go";
import {CiChat1} from "react-icons/ci";
import {RiCoupon3Line} from "react-icons/ri";
import {FiLifeBuoy} from "react-icons/fi";
import {IoIosLogOut} from "react-icons/io";
import dataFatch from "@/lib/api/DataFatch";
import dataFetch from "@/lib/api/DataFatch";

const dataMenu = [
    {id: 1, name: "Gösterge Paneli", icon: <MdDashboard size={20}/>},
    {id: 2, name: "Kullanıcı Bilgilerim", icon: <FaRegUser size={20}/>},
    {id: 3, name: "Kamu Hesabı", icon: <RiAccountPinBoxLine size={20}/>},
    {id: 4, name: "Açık Pozisyonlar", icon: <GoBriefcase size={20}/>},
    {id: 5, name: "Mesajlar", icon: <CiChat1 size={20}/>},
    {id: 6, name: "Abonelik Yönetimi", icon: <RiCoupon3Line size={20}/>},
    {id: 7, name: "Destek", icon: <FiLifeBuoy size={20}/>},
];

function Sidbar() {
    const [activeId, setActiveId] = useState(null);

    return (
        <div
            className="w-[220px] h-[1080px] overflow-x-hidden flex flex-col bg-[#F9FAFB] border-r border-r-[#eeeeee] shadow-lg">

            <div className="w-[170px] h-[200px] mt-10 mx-auto flex flex-col items-center justify-center flex-shrink-0">
                <div className="bg-[#EAECF0] w-[76px] h-[76px] mb-2 flex items-center justify-center rounded-[14px]">
                    <RiGovernmentLine color="#D0D5DD" size={30}/>
                </div>
                <div className="text-center">
                    <span className="text-[#667085] text-md">Adiyaman Ünive...</span>
                    <p className="text-sm text-[#98A2B3]">(Kurumsal)</p>
                </div>
            </div>


            <div className=" flex-1 overflow-y-auto mt-4 px-1">
                <ul className="flex flex-col">
                    {dataMenu.map((link) => (
                        <li
                            key={link.id}
                            onClick={() => setActiveId(link.id)}
                            className={`flex items-center justify-start mt-2   w-[176px] h-[48px] rounded-[10px] px-3 cursor-pointer
                ${activeId === link.id ? "bg-blue-500 text-white font-bold" : "text-[#98A2B3] hover:bg-gray-200"}
              `}
                        >
                            {link.icon}
                            <span className="ml-3 text-[12px]">{link.name}</span>
                        </li>
                    ))}
                </ul>
            </div>


            <div
                className="text-[#98A2B3] px-3 py-3 flex items-center justify-start border-t border-t-[#eeeeee] flex-shrink-0">
                <IoIosLogOut size={20} className="mr-2"/>
                <p className="text-[#98A2B3] text-sm">Çıkış Yap</p>
            </div>
        </div>
    );
}

export default Sidbar;
