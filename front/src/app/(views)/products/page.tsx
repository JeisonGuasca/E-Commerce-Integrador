import { categories } from "@/helpers/categories";
import React from "react";
import ProductsList from "../(home)/components/productsList";
import { getProductsByCategory } from "@/services/products";
import Link from "next/link";
import { routes } from "@/routes";
import clsx from "clsx";

const ProductsPage = async({
    searchParams,
}:{
    searchParams?: SearchParams<{category: string}>;
}) => {
    const {category = undefined } = (await searchParams) || {};
    console.log("Category:", category);

    const products = await getProductsByCategory(category || "all");


    return (
        <div style={{ display: "flex", gap: "2rem" }}>
            {/* Sidebar de categorías */}
            <aside style={{ minWidth: "200px" }}>
                <h2 className="text-lg font-semibold mb-4 text-gray-700 tracking-wide">
                    Categorías
                </h2>               
                    <ul className="list-none p-0 flex flex-col gap-1.5">
                        <li>
                            <Link href={routes.products + "?category=all"}>
                                <span>Ver todos</span>
                            </Link>
                        </li>
                        {categories.map((currentCategory) => (
                            <li key={currentCategory.id}>
                                <Link href={routes.products + `?category=${currentCategory.id?.toLocaleString()}`}>
                                    <span className={clsx({
                                        "font-bold": 
                                        currentCategory.id.toLocaleString() === 
                                        category,
                                    })}
                                >
                                {currentCategory.name}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>               
            </aside>
            {/* Lista de productos */}
            <main style={{ flex: 1 }}>
                <h1>Productos</h1>
                <ProductsList products={products} />
            </main>
        </div>
    );
    
}
export default ProductsPage;