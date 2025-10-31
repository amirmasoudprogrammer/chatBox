"use client";
import React, { useState } from "react";
import { Atom } from "react-loading-indicators";
import UserCard from "../molecules/UserCard";
import ChatPopup from "@/features/Chat/organisms/ChatPopup";


export default function UserList({ data, loading }) {
    const [chatPopup, setChatPopup] = useState({ show: false, id: null });

    if (loading)
        return (
            <div className="m-auto flex items-center justify-center">
                <Atom color="#32cd32" size="medium" text="کمی صبر کنید.." />
            </div>
        );

    return (
        <>
            <div className="flex items-start flex-col justify-between px-3">
                {data.slice(0, 6).map((item) => (
                    <UserCard key={item.id} data={item} onOpenChat={(id) => setChatPopup({ show: true, id })} />
                ))}
            </div>

            {chatPopup.show && <ChatPopup chatPopup={chatPopup} setChatPopup={setChatPopup} />}
        </>
    );
}
