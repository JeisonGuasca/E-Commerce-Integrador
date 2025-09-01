"use client"

import Modal from "@/components/layout/modal";
import Button from "@/components/ui/button";
import { useAuthContext } from "@/context/authContext";
import { useCartContext } from "@/context/cartContext";
import { routes } from "@/routes";
import { postOrders } from "@/services/orders";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

    const CreateOrder = () => {
        const router = useRouter()
        const {token, user} = useAuthContext();
        const {cart, resetCart} = useCartContext();

        //logica modal y boton
        const [isOpen, setIsOpen] = useState<boolean>(false);

        const onClose = () => setIsOpen(false);
        const onOpen = () => setIsOpen(true);
        
    const handleOrder = async() => {
        try {
            const payLoad: CreateOrderDto = {
                products: cart?.map((product) => product.id!) || [],
                userId: user?.id!
            };


            const res = await postOrders(token || "", payLoad);

            if(!res || res?.error){
                return toast.error("Ocucrrio un error al generar la orden");
            }

            toast.success (`Orden #${res?.id}: Creada con éxito`);
            setTimeout(() => {
            resetCart();         
            },1980);

            setTimeout(() => {
                router.push(routes.profile);
            },2000)
        } catch (e) {
            console.warn("Error create order", (e as Error)?.message);
            toast.error("Ocucrrio un error al generar la orden");
        }
    };

    return (
        <>
        {/* el que se ve al lado del titulo */}
        <Button label="Crear orden" onClick={onOpen}/>
        <Modal isOpen={isOpen} onClose={onClose}>
            <div>
                <div>
                    ¿Estas seguro que deseas crear una orden?
                </div>
                <div>
                    <Button variant="outline" label="Cancelar" onClick={onClose}/>
                    <Button variant="primary" label="Crear orden" onClick={handleOrder}/>
                </div>
            </div>
        </Modal>
        </>
    );
};
export default CreateOrder;