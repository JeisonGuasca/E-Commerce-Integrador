"use client";

import { useCartContext } from "@/context/cartContext";
import React from "react";

const ProductCartCart = (product:Partial<IProduct> | null) => {
    if(!product) return
    const {removeFromCart} = useCartContext();

return(
                        <li
                        key={product.id}
                        className="flex items-center mb-4 bg-gray-100 rounded-lg p-3"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded-lg mr-4"
                        />
                        <div className="flex-1">
                            <h3 className="m-0 text-lg font-semibold">{product.name} </h3>
                            {/* <h1>{product?.price && handleTag(product.price)}</h1>  */}
                            <span className="font-bold text-gray-800">${product.price}</span>
                        </div>
                        <button
                            className="ml-4 bg-red-500 text-white rounded px-3 py-2 hover:bg-red-600 transition " 
                            onClick={() => removeFromCart(product.id || 0)}
                        >
                        Borrar</button>
                    </li>
)
}

export default ProductCartCart;