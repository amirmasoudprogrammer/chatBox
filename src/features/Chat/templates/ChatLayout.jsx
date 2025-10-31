"use client";
import React from "react";
import { CiSearch } from "react-icons/ci";
import UserList from "../organisms/UserList";

export default function ChatLayout({ data, loading }) {
    return (
        <div className="w-[320px] h-[960px] rounded-xl mt-5 shadow-md border border-slate-100 overflow-hidden">
            <div className="flex items-center mt-4 ml-4">
                <p className="text-[#667085] whitespace-nowrap mr-3">Mesajlar</p>
                <span className="flex-1 h-[1px] bg-[#EAECF0] mr-2"></span>
            </div>
            <div className="w-[300px] m-auto mt-5 h-[44px] flex items-center gap-2 bg-[#FFFFFF] border border-[#D0D5DD] rounded-lg px-3">
                <input
                    type="text"
                    placeholder="Ara"
                    className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
                />
                <CiSearch className="text-gray-500 text-xl" />
            </div>
            <UserList data={data} loading={loading} />
        </div>
    );
}
