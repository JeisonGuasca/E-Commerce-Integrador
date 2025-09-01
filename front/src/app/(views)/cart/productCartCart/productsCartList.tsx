"use client"

import { useCartContext } from "@/context/cartContext";
import React, { useEffect } from "react";
import ProductCartCart from "./productCartCart";
import Loader from "@/components/ui/loader/loader";
import { toast } from "react-toastify";

const ProductsCartList = () => {
    const {cart, priceTotal} = useCartContext();

    useEffect(()=>{
        if (cart && cart.length > 5 ) {
            toast.success("sos un usuario destacado")
        }
    },[cart])

        if(cart === null){
        return <Loader/>
    }
    return (
        <>
        <ul>
                {cart?.map((product) => (
                    <ProductCartCart key= {product?.name} {...(product || null)}/>
                ))}
            </ul>
            <h2>Total: ${priceTotal()}</h2>
        </>
    )
}
export default ProductsCartList;