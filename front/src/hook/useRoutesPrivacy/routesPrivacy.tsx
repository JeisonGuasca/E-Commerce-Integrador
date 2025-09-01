"use client"

import React, { ReactNode } from "react";
import useRoutesPrivacy from "./useRoutesPrivacy";
import Loader from "@/components/ui/loader/loader";


const RoutesPrivacy = ({children}:{ children:ReactNode}) =>{
    const {loading} = useRoutesPrivacy();

    if (loading){
        return (
        <div className="w-screen h-screen justity-center flex items-center">
            <Loader/>
        </div>
        );
    }
    
    return <>{children}</>;
}
export default RoutesPrivacy;