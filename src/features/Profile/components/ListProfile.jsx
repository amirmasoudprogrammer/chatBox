import React from 'react';
import {Atom} from "react-loading-indicators";
import CardProfile from "@/features/Profile/components/CardProfile";

function ListProfile({data ,loading}) {
    if (loading) return <div className="m-auto flex items-center justify-center"><Atom color="#32cd32" size="medium" text="کمی صبر کنید.." textColor="" /></div>

    return (
        <div className="flex items-start flex-col justify-between px-5">
            {
                data.slice(0,4).map((item) => <CardProfile data={item} key={item.id}/>)
            }
        </div>
    );
}

export default ListProfile;