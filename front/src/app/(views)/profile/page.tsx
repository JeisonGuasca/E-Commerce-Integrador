import React from "react";
import UserData from "./components/userData";
import OrdersList from "./components/ordersList";

// export const handleTag = (price: number) => {
//     if (price > 300) {
//         return "producto alto valor";
//     } else {
//         return "producto bajo valor";
//     }
// };
const PageProfile = () => {

return (
    <div style={{ 
        margin: "2rem", 
        padding: "2rem", 
        border: "1px solid #ddd", 
        borderRadius: 8 }}>

    <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "1rem" }}>Perfil de Usuario</h2>

    <div
        style={{
            marginBottom: "2rem",
            backgroundImage: "url('https://images.unsplash.com/photo-1634571760676-2e4209bde95b?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: 12,
            padding: "2rem",
            color: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
        }}
    >
    <UserData/>
    </div>

    <h3>Órdenes</h3>
    <OrdersList/>
    </div>
);
};

export default PageProfile;


