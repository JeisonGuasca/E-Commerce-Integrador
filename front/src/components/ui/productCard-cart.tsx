'use client'; // esto convierte el archivo en un componente tipo react puro
import { categories} from "@/helpers/categories";
import React, { FC } from "react";

const ProductCardCart: FC<Partial<IProduct>>= ({
    description,
    id,
    image,
    name,
    price,
    stock,
    categoryId
}) => {
    return (
    <div className="flex gap-2 2-full">
        <div className="] h-44">
            <img src={image} alt={name} className="h-44"/>
        </div>
        <div className="flex -1]">
            <span>{categories.find(c =>c.id === categoryId)?.name || "Categoria"}</span>
            <h3>{name}</h3>
            <p>{description}</p>
            <p>Hay {(stock || - 0) - 1} mas disponibles</p>
            <span>${price}</span> 
        </div>
        <div className="">
            <button aria-label="eliminar" />
        </div>
    </div>

    
)
}
export default ProductCardCart;