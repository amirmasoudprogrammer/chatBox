import React from 'react';
import Sidbar from "@/modules/layouts/Sidbar";
import Image from "next/image";
import { IoIosNotificationsOutline } from "react-icons/io";
import { MdOutlineTranslate } from "react-icons/md";


function Layout({children}) {
    return (
        <div className="flex">
            <Sidbar/>
            <div className='mt-0 mr-5 ml-5  w-full'>
                <div className="flex  items-center py-5 justify-between w-full border-b border-[#D0D5DD]">
                    <Image className="ml-5" alt="image" src="/image/Facultyfind.svg" width={114} height={30}/>
                    <div className="flex items-center">
                        <div className="w-[44px] rounded-lg cursor-pointer mr-5 flex items-center justify-center h-[44px] border border-[#D0D5DD]">
                            <IoIosNotificationsOutline size={20} color="#667085"/>
                        </div>
                        <div className="w-[44px] rounded-lg h-[44px] cursor-pointer flex items-center justify-center border border-[#D0D5DD]">
                            <MdOutlineTranslate size={20} color="#667085"/>

                        </div>
                    </div>
                </div>

                <div>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Layout;