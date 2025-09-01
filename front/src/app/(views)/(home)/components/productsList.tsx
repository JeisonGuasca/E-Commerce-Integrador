

import React, { FC } from "react";
import ProductCard from "@/components/ui/productCard/productCard";
import { products } from "@/helpers/products";
interface ProductsListProps {
    products: IProduct[]
}


const ProductsList: FC<ProductsListProps> = ({ products }) => {
    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products?.map((product) =>(
                <ProductCard {...product} key={product.id}/>         
    ))} 
    {!products?.length && <span>No hay productos por mostrar</span>} 
        </div>
    );
};
export default ProductsList;