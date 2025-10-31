"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoIosArrowBack, IoMdMore } from "react-icons/io";
import Image from "next/image";
import MessageList from "@/features/Chat/molecules/MessageList";
import ChatInput from "@/features/Chat/atoms/ChatInput";


 function ChatPopup({ chatPopup, setChatPopup }) {
    const [texts, setTexts] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleAddText = () => {
        if (inputValue.trim() === "") return;
        setTexts((prev) => [...prev, inputValue.trim()]);
        setInputValue("");
    };

    return (
        <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-24 left-23 right-5 flex flex-col justify-between bg-white w-[320px] h-[970px] rounded-xl shadow-lg p-3 z-40 border border-slate-300"
        >
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <div className="flex items-center">
                    <div
                        onClick={() => setChatPopup({ show: false, id: null })}
                        className="cursor-pointer w-[33px] h-[33px] border border-[#D0D5DD] text-[#667085] flex items-center justify-center rounded-lg"
                    >
                        <IoIosArrowBack size={18} />
                    </div>
                    <div className="ml-3 flex items-center">
                        <Image
                            className="rounded-lg"
                            src="/image/image.jpg"
                            alt="image"
                            width={33}
                            height={33}
                        />
                        <div className="ml-2">
                            <p className="text-[11px] text-black">ADIYAMAN ÜNİVERSİTESİ</p>
                            <p className="text-black text-[12px]">{chatPopup.id}</p>
                        </div>
                    </div>
                </div>
                <div className="w-[33px] h-[33px] border border-[#D0D5DD] text-[#667085] flex items-center justify-center rounded-lg">
                    <IoMdMore />
                </div>
            </div>

            <MessageList texts={texts} />
            <ChatInput value={inputValue} onChange={setInputValue} onSend={handleAddText} />
        </motion.div>
    );
}
export default ChatPopup