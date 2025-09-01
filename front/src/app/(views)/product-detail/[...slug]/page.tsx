import AddCartButton from "@/components/ui/productCard/addCartButton";
import { products } from "@/helpers/products";
import { routes } from "@/routes";
import { getProductById } from "@/services/products";
import { redirect } from "next/navigation";
import React from "react";

export default async function Page({ 
    params, 

}: {
    params: Params<{slug: string[]}>;
}) {
    const {slug} = await params;
    const [id, _] = slug;

// simulamos que llamamos al back y consultamos con el id por el detalle de ese producto, para simular hacemos un find en el 
// array harcodeado que tenemos de productos que usamos para la home 
    // const product = products.find ((p)=> p.id === Number (id));
    const product = await getProductById(id);


// si cuando hacemos la busqueda del producto no existe ningun producto con ese id le pedimos a nuestra app que redirreccione al usuario a la pagina de not found(no encontrado)
    if (!product){
        return redirect(routes.notFound);
    }


    // si todo esta bien y  si encontro un producto va a renderizar o devolver la ui del producto con los datos 
    return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "2rem", border: "1px solid #eee", borderRadius: 8 }}>
    <h1 style={{ marginBottom: 16 }}>{product.name}</h1>

    {product.image && (
    <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", maxHeight: 300, objectFit: "cover", borderRadius: 8, marginBottom: 16 }}
    />
)}

    <p style={{ fontSize: 18, marginBottom: 8 }}>
    <strong>Precio:</strong> ${product.price}
    </p>

    <p style={{ color: "#555", marginBottom: 16 }}>
    {product.description}
    </p>
    <div>
        <AddCartButton product={product}/>
    </div>
</div>
);
}
