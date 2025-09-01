import { products } from "@/helpers/products";
import React from "react";

const PageLanding = () => {
    const cart = products.slice(2,5)
    return (
<main className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 flex items-center justify-center py-16 px-6">
<section className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col items-center relative overflow-hidden">
    {/* Decorativo con animación sutil */}
    <div className="absolute top-0 -left-10 w-40 h-40 bg-purple-200 rounded-full opacity-30 blur-3xl animate-pulse" />
    <div className="absolute bottom-0 -right-10 w-40 h-40 bg-blue-200 rounded-full opacity-30 blur-3xl animate-pulse" />

    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 text-center leading-tight drop-shadow-md">
    🌟 Productos Destacados
    </h1>
    <p className="text-xl text-gray-600 mb-12 text-center max-w-2xl">
    Transforma tu día con artículos cuidadosamente seleccionados para ti. ¡No dejes pasar esta oportunidad!
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-10">
    {cart.map((product) => (
        <div
        key={product.id}
        className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-xl transition duration-300 transform hover:-translate-y-1 p-6 flex flex-col items-center text-center"
        >
        <img
            src={product.image}
            alt={product.name}
            className="w-32 h-32 object-contain mb-4 drop-shadow-md"
        />
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">{product.name}</h2>
        <p className="text-gray-500 text-sm mb-3">{product.description}</p>
        <span className="text-xl font-bold text-indigo-600 mb-4">${product.price}</span>
        {/* <button className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:from-indigo-600 hover:to-blue-600 transition shadow-lg">
            ¡Lo quiero!
          </button> */}
        </div>
    ))}
    </div>

    <a
    href="/"
    className="inline-block bg-gradient-to-r from-green-400 to-lime-500 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl hover:from-green-500 hover:to-lime-600 transition transform hover:scale-105"
    >
    Comprar Ahora
    </a>
</section>
</main>
    )
}
export default PageLanding;