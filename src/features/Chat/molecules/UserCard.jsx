"use client";
import React from "react";
import { FaCheckDouble } from "react-icons/fa6";
import UserAvatar from "@/features/Chat/atoms/UserAvatar";


 function UserCard({ data, onOpenChat }) {
    return (
        <div className="flex group items-center justify-between rounded-lg w-[290px] mt-2 cursor-pointer h-[70px] hover:border pt-2 border-slate-200">
            <div className="flex items-start justify-start">
                <div className="ml-2 mb-2">
                    <UserAvatar name={data.name} email={data.email} avatar={data.avatar} />
                </div>
            </div>

            <div
                onClick={() => onOpenChat(data.id)}
                className="hidden group-hover:block rounded-lg flex items-center justify-center w-[34px] h-[34px] bg-[#2E90FA] mr-5 mt-2"
            >
                <p className="pt-1">{data.id}</p>
            </div>

            <div className="group-hover:hidden text-blue-500">
                <FaCheckDouble />
            </div>
        </div>
    );
}
export default UserCard