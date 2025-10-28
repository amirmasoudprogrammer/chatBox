import React from 'react';
import ChestCard from "@/modules/Price/components/ChestCard";
import {Atom} from "react-loading-indicators"

function ChestList({data,error,loading}) {

    if (loading) return <div className="m-auto flex items-center justify-center"><Atom color="#32cd32" size="medium" text="کمی صبر کنید.." textColor="" /></div>
    return (
        <div className="text-black px-2 pt-5 flex items-start justify-start flex-col ">
            {data.slice(0,3).map(cart => <ChestCard data={cart} key={cart.id}/>)}

        </div>
    );
}

export default ChestList;