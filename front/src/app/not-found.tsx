import Container from "@/components/layout/container";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar/navbar";
import React from "react";


const NotFound = () => {
    return (
        <>
        <Navbar/> 
        <Container>
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-7xl font-bold text-gray-800">404</h1>
            <h2 className="text-2xl text-gray-500 mt-2">Página no encontrada</h2>
            <p className="text-gray-500 mb-8 mt-2">
                Lo sentimos, la página que buscas no existe.
            </p>
            <a href="/" className="text-blue-600 underline">
                Volver al inicio
            </a>
        </div>
        </Container>
        <Footer/>
        </>
    )
}
export default NotFound;