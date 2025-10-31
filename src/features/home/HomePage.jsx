import React from 'react';
import {RiCoupon3Fill} from "react-icons/ri";
import Price from "@/features/Price/Price";
import Profile from "@/features/Profile/Profile";
import Chat from "@/features/Chat/Chat";



function HomePage(props) {

    return (
        <div className="flex ">

        <div className="flex items-start justify-between flex-col mt-5 ">

            <div className="w-[855px] h-[100px] bg-cover bg-center rounded-lg"
                style={{backgroundImage: "url('/image/banner.png')"}}
            >
                <div className="w-[500px] p-5 h-[100px] rounded-lg bg-gradient-to-r from-[#175CD3] to-transparent">
                    <div className=" flex items-center">
                        <RiCoupon3Fill/>

                        <span className="ml-2 text-lg">Altın Bilet Paketi</span>


                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm mt-3">Kalan Gün: 360 gün (11.01.2025)</p>
                        <p className="text-sm mt-3">Kalan İş İlanı: 30 adet</p>
                    </div>
                </div>
            </div>
            <div className="flex">
             <Price/>
             <Profile/>

            </div>

        </div>


            <div className='w-full'>
                <Chat/>
            </div>
        </div>
    );
}

export default HomePage;