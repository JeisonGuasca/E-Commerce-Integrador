import Link from "next/link";
import React from "react";
import LoginForm from "./components/loginForm";

const page =() =>{
    return (
        <div>
        <h2 className="text-1xl font-bold text-neutral-600 text-center my-3">
            Iniciar sesion
        </h2>
        <LoginForm/>
        <p className="text-center text-sm text-neutral-500 mt-3">
            ¿No tienes una cuenta?{" "}
            <Link href="/register" className="text-blue-600 hover:underline">
                Regístrate
            </Link> 
        </p>  
        </div>
    )
}
export default page