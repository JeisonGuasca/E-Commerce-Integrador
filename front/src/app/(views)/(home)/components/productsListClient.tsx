
"use client";
import React, { FC, useEffect, useState } from "react";
import ProductCard from "@/components/ui/productCard/productCard";
import { getProducts } from "@/services/products";



const ProductsListClient: FC = () => {
    const [products, setProducts] = useState<IProduct[]>();

useEffect(() => {
    const request= async () => {
    const data = await getProducts();

    setProducts(data); 
    }
    request();
},[])

    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products?.map((product) =>(
                <ProductCard {...product} key={product.id}/>         
    ))}
     {/* hacer mas bonito esto */}
    {!products?.length && <span>No hay productos por mostrar</span>} 
        </div>
    )
}
export default ProductsListClient;