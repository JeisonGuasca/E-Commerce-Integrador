
import ProductsList from "./components/productsList";
import { getProducts } from "@/services/products";

// import ProductsListClient from "./components/productsListClient";

const getData = async () => {
  const products = await getProducts();
  const categories: any[] = [];
  return {
    products,
    categories
  }
}

export default async function Home() {
  const { products, categories} = await getData();


  return (
    <div>
      
    <section className="w-full h-96 flex items-center justify-center bg-gray-100 mb-8">
      <img
        src="https://images.unsplash.com/photo-1702390740712-ce6daf1673be?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        // "https://images.unsplash.com/photo-1617220933132-4e0d0596ff64?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Hero"
        className="object-cover w-full h-full rounded-lg shadow-lg" 
      />
    </section>
      
  <section>
    <h2> Productos destacados </h2>
    <ProductsList products={products} /> 
  
  </section>
    </div>
  );
}
