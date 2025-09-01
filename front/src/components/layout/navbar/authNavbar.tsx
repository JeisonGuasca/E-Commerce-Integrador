"use client";
import Button from '@/components/ui/button';
import { routes } from '@/routes';
import Link from 'next/link';
import React from 'react';
import { MdLogout } from "react-icons/md";
import { GrCart } from "react-icons/gr";
import { FaRegUser } from "react-icons/fa";
import { useAuthContext } from '@/context/authContext';
import { usePathname } from 'next/navigation';
import Loader from '@/components/ui/loader/loader';
import { useCartContext } from '@/context/cartContext';


export const AuthNav = () => {
    const {isAuth, resetUserData} = useAuthContext();
    // const isAuth = false; // Replace with actual authentication logic
    const pathname = usePathname();
    const {total, resetCart} = useCartContext();

        
    const user = {
    id: 1,
    name: "",
    email: "",
    address: "",
    phone: "",
    role: "",
    //     name: "Carlos Pérez",
    // email: "carlos.perez@example.com",
    // address: "Cra 45 #12-34, Bogotá, Colombia",
    // phone: "+57 3001234567",
    // role: "user",
    
};

const logout = () => {
    resetUserData();
    resetCart();

    if(pathname === routes.home){
        location.href = routes.login;
        return
    }
    location.href = routes.home;

};
if (isAuth === null) {
    return <Loader/>;
}


    if (!isAuth) { //FALSE
        return (
        <div>
            <Link href={routes.login}>
            <Button
                label="Iniciar Sesion"
                variant='outline'
        />
        </Link>
            <Link href={routes.register}>
            <Button
                label="Registrarse"
                variant='outline'
        />
        </Link>
        </div>
    );
}    

//TRUE
    return (
    <div className="flex items-center space-x-4 rtl:space-x-reverse">
        <Link href={routes.cart} className="relative">
            <GrCart className="h-5 w-5 text-gray-500" />
            { Boolean (total) &&  (
            <span className="absolute -top-2 -right-2 bg-secondary-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {total}
            </span>
            )}
        </Link>
        <Link href={routes.profile} className='flex items-center space-x-2 rtl:space-x-reverse'>
            <FaRegUser  className="h-5 w-5 text-gray-500" />
        <span className='cursor-pointer font-medium'> {user.name}</span>
        </Link>
        <div onClick={logout} className="cursor-pointer">
            <MdLogout className="h-5 w-5 text-gray-500" />
        </div>
    </div>
    );
}

