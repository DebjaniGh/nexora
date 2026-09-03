import "./Products.css";
import { ProductCard } from "./ProductCard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "./products-api";

export function Products() {
  const [searchParam] = useSearchParams();
  const srchTerm = searchParam.get("search");

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products", srchTerm],
    queryFn: () => fetchProducts(srchTerm),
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
