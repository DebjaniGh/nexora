import "./Products.css";
// import { products } from "../../data/products";
import { ProductCard } from "./ProductCard";
import { useQuery } from "@tanstack/react-query";

async function fetchProducts() {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("failed to load data.");
  }

  return response.json();
}

export function Products() {
  const url = "https://fakestoreapi.com/products";

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  return (
    <div className="container">
      {isLoading && <p>Loading ...</p>}
      {error && <p>{error.message}</p>}
      {!isLoading && !error && (
        <div className="products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
