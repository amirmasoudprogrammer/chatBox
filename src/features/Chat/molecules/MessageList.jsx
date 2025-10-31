"use client";
import React from "react";
import MessageBubble from "@/features/Chat/atoms/MessageBubble";


function MessageList({ texts }) {
    if (!texts.length) {
        return <p className="text-sm text-gray-400 text-center mt-4">هنوز پیامی وجود ندارد.</p>;
    }

    return (
        <div className="flex-1 mt-2 overflow-y-auto space-y-2">
            {texts.map((t, i) => (
                <MessageBubble key={i} text={t} />
            ))}
        </div>
    );
}
export default MessageList