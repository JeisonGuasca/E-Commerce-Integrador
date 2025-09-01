'use client'; // esto convierte el archivo en un componente tipo react puro
import React, { FC } from "react";
import LabelStock from "../labelStock/labelStock";
import Button from "../button";
import { routes } from "@/routes";
import { useRouter } from "next/navigation";
import AddCartButton from "./addCartButton";

const ProductCard: FC<Partial<IProduct>>= (product) => {
    const {
    description,
    id,
    image,
    name,
    price,
    stock,
} = product
    const router = useRouter();
    const handleClick= ()=>{
        router.push(`${routes.product_detail}/${id}/${name}`);
    };
    return(
    
<div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
    onClick={handleClick}
    >
    
        <img 
        className="p-8 rounded-t-lg" 
        src={image || "https://via.placeholder.com/150"} 
        // "/docs/images/products/apple-watch.png"
        alt={name || "product image"} 
        />
    
    <div className="px-5 pb-5">
        
            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
            {name || "product name"}
            </h5>
        
<p  className="mt-2 text-sm text-gray-500 dark:text-gray-400">
    {description || "Product Description"}
</p>

<LabelStock stock={stock}/>
        <div className="flex items-center flex-col justify-between gap-3 my-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
                ${price || "00.0"}
                </span>
                <AddCartButton product={product}/>
        </div>
    </div>
</div>

    )
}
export default ProductCard;