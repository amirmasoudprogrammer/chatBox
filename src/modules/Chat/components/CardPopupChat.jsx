"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoIosArrowBack } from "react-icons/io";
import Image from "next/image";
import { IoMdMore } from "react-icons/io";
import { FiSend } from "react-icons/fi";


function CardPopupChat({ setChatPopup, chatPopup }) {
    const [texts, setTexts] = useState([]);
    const [inputValue, setInputValue] = useState("");


    const handleAddText = (e) => {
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
                            <p className="text-[11px] text-black">
                                ADIYAMAN ÜNİVERSİTESİ
                            </p>
                            <p className="text-black text-[12px]">
                                {chatPopup.id}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="w-[33px] h-[33px] border border-[#D0D5DD] text-[#667085] flex items-center justify-center rounded-lg">
                    <IoMdMore />
                </div>
            </div>


          <div>
              <div className="flex-1 mt-2 overflow-y-auto space-y-2">
                  {texts.length === 0 ? (
                      <p className="text-sm text-gray-400 text-center mt-4">
                          هنوز پیامی وجود ندارد.
                      </p>
                  ) : (
                      texts.map((text, index) => (
                          <div
                              key={index}
                              className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm self-end max-w-[80%] ml-auto"
                          >
                              {text}
                          </div>
                      ))
                  )}
              </div>


              <div className="mt-3 border-t pt-2 flex items-center">
                  <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="پیام خود را بنویسید..."
                      className="flex-1 border text-black border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button onClick={handleAddText} className="mr-2 ml-2 w-[44px] h-[44px] bg-[#1570EF] rounded-lg flex items-center justify-center"><FiSend /></button>
              </div>
          </div>
        </motion.div>
    );
}

export default CardPopupChat;
