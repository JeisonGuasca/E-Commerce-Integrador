"use client"
import Loader from "@/components/ui/loader/loader";
import { useAuthContext } from "@/context/authContext";
import { getUserOrders } from "@/services/orders";
import React, { useEffect, useState } from "react";

const OrdersList = () => {
    const [orders, setOrders] = useState<IOrder[] | null>();
    const [loading, setLoading] = useState<boolean | null>(true);

    const { token = null } = useAuthContext();

    useEffect (()=> {
        const request = async()=>{
            try {
                setLoading(true);

                if(token === null){
                    throw Error("Token dont exist")
                }
                return setOrders(await getUserOrders(token!));              
            } catch (e) {
                console.warn("Error fetching orders", (e as Error)?.message);
                setOrders([]);               
            }finally{
                setLoading(false)
            }
        };

    typeof token === "string" && request();
    }, [token]);

    if(loading){
        return <Loader/>;
    }

    return(
            <ul>
        {orders?.map(order => (
            <li key={order.id} style={{ marginBottom: "2rem", border: "1px solid #eee", borderRadius: 6, padding: "1rem" }}>
            <div>
                <strong>ID:</strong> {order.id}
            </div>
            <div>
                <strong>Estado:</strong> {order.status}
            </div>
            <div>
                <strong>Fecha:</strong> {new Date(order.date).toLocaleString()}
            </div>
            <div>
                <strong>Productos:</strong>
                <ul style={{ marginTop: "0.5rem" }}>
                {order.products.map(product => (
                    <li
                        key={product.id}
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "1rem",
                            background: "rgb(247, 247, 247)",
                            border: "1px solid #e0e0e0",
                            borderRadius: 10,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                            padding: "1rem",
                            marginBottom: "1rem",
                            
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{
                                width: 120,
                                height: 120,
                                objectFit: "cover",
                                borderRadius: 8,
                                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                                flexShrink: 0,
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: "bold", fontSize: "1.1rem", marginBottom: 4 }}>
                                {product.name}
                            </div>
                            
                            <div style={{ color: "#555", fontSize: "0.95rem", marginBottom: 6 }}>
                                <strong>Descripción:</strong> {product.description}
                            </div>
                            <div style={{ marginBottom: 4 }}>
                                <strong>Precio:</strong> ${product.price}
                            </div>
                            <div style={{ marginBottom: 4 }}>
                                <strong>Stock:</strong> {product.stock}
                            </div>
                            <div>
                                <strong>Categoría ID:</strong> {product.categoryId}
                            </div>
                        </div>
                    </li>
                ))}
                </ul>
            </div>
            </li>
        ))}
        {!Boolean (orders?.length) && <span>No hay ordenes para este usuario</span>}
    </ul>
    );
};

export default OrdersList;