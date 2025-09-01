
import React from "react";
import CreateOrder from "./productCartCart/createOrder";
import ProductsCartList from "./productCartCart/productsCartList";


const PageCart = () => {
    return (
        <div>
            <div className="flex justify-between w-full">
                <h1>Mi Carrito</h1>
            <CreateOrder/>
            </div>
        <ProductsCartList/>
        </div>
    );
}
export default PageCart;