import React, {useState} from 'react';
import {Atom} from "react-loading-indicators";
import CardUsers from "@/modules/Chat/components/CardUsers";
import CardPopupChat from "@/modules/Chat/components/CardPopupChat";

function ListUsers({data,loading}) {
    const [chatPopup , setChatPopup] = useState({show:false ,id:null})
    if (loading) return <div className="m-auto flex items-center justify-center"><Atom color="#32cd32" size="medium" text="کمی صبر کنید.." textColor="" /></div>



    return (
        <>
        <div className="flex items-start flex-col justify-between px-3">
            {
                data.slice(0,6).map((item) => <CardUsers data={item} key={item.id} setChatPopup={setChatPopup}/>)
            }
        </div>

            {chatPopup.show && (
                <CardPopupChat  setChatPopup={setChatPopup} chatPopup={chatPopup}/>
            )}
        </>

    );
}

export default ListUsers;