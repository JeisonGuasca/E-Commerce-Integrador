import React from "react";
import NavItem from "./nav-item";
import { GiHamburgerMenu } from "react-icons/gi";
import { SiApple } from "react-icons/si";
import { NavLinks } from "@/constants/navLinks";
import { routes } from "@/routes";
import { AuthNav } from "./authNavbar";

const Navbar = () => {
    return(
        
<nav className="bg-white border-gray-200 dark:bg-gray-900">
  <div className="max-w-6xl flex flex-wrap items-center justify-between mx-auto py-4 px-4 md:px-0">
    <a href={routes.home} className="flex items-center space-x-3 rtl:space-x-reverse">
    <SiApple className="h-8"/>
        <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">iWay Shop</span>
    </a>
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <GiHamburgerMenu />
        {/* <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg> */}
    </button>
    <div className="hidden w-full flex-1 md:ml-4 md:block md:w-auto" id="navbar-default">
        <ul className="font-medium flex flex-col items-center justify-center p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
        {NavLinks.map((link)=> (
        <NavItem key={link.href} href={link.href} label={link.label} />
        ))}  
        {/* // <NavItem href="/profile" label="Perfil"/>
        // <NavItem href="/cart" label="Carrito"/> */}
        </ul>
    </div>
    <AuthNav />
  </div>
</nav>
    )
}
export default Navbar;