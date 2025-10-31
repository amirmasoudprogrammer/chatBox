"use client";
import React from "react";
import { FiSend } from "react-icons/fi";

 function ChatInput({ value, onChange, onSend }) {
    return (
        <div className="mt-3 border-t pt-2 flex items-center">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="پیام خود را بنویسید..."
                className="flex-1 border text-black border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={onSend}
                className="mr-2 ml-2 w-[44px] h-[44px] bg-[#1570EF] rounded-lg flex items-center justify-center"
            >
                <FiSend />
            </button>
        </div>
    );
}
export default ChatInput