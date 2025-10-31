"use client";
import React from 'react';
import {useFetchChest} from "@/features/Price/hooks/useFetchChest";
import ChestList from "@/features/Price/organisms/ChestList";


function Price(props) {
    const {data,error, loading} = useFetchChest()

    return (
        <div className="w-[450px] h-[840px] rounded-xl mb-5 mt-5  shadow-md border border-slate-100 mr-5 overflow-hidden">
            <div className="flex items-center mt-4 ml-4">
                <p className="text-[#667085] whitespace-nowrap mr-3">Açık Pozisyonlar</p>
                <span className="flex-1 h-[1px] bg-[#EAECF0] mr-2"></span>
            </div>
            <ChestList data={data} error={error} loading={loading}/>
        </div>
    );
}

export default Price;