"use client";
import React from "react";
import { useFetchChat } from "./hooks/useFetchChat";
import ChatLayout from "./templates/ChatLayout";

export default function Chat() {
    const { data, loading } = useFetchChat();
    return <ChatLayout data={data} loading={loading} />;
}
