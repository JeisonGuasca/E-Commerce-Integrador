"use client"; 
import React, { FC } from "react";
import Button from "../button";
import Link from "next/link";
import { routes } from "@/routes";
import { useAuthContext } from "@/context/authContext";
import { useCartContext } from "@/context/cartContext";
import Loader from "../loader/loader";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const AddCartButton: FC<{product: Partial<IProduct>}>= ({product}) => {
    
    const { isAuth } = useAuthContext();
    const{ addToCart, isProductInCart } = useCartContext();
    const isOnCart = isProductInCart(product.id ||0);
    const router =  useRouter();

    const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        
        addToCart(product);

        return toast.success("Producto añadido al carrito", {
            autoClose: 1500,
        });
    };

    if(isAuth == null){
        return <Loader/>;
    }

    if (isAuth == false) {
        return (
            <div>
                <p>
                    Debes, <Link href={routes.login} className="text-primary-500 underline hover:font-medium"> iniciar sesión</Link> para agregar productos al carrito.
                </p>
            </div>
        );
    }

    // if (isProductInCart(product?.id || 0 )){
    //     <Button label= "Producto agregado" className="w-full" disabled variant="outline"/>
    // }
        
    return (
    <Button 
    label={ isOnCart ? "Producto agregado":"agregar al carrito"} 
    className="w-full" 
    variant={isOnCart ? "outline":"primary"} 
    onClick={isOnCart ? ()=>null :handleAddToCart}
    disabled={isOnCart}
    />
    );
};

export default AddCartButton;
