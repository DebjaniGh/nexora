import "./Products.css";
import { ProductCard } from "./ProductCard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "./products-api";

export function Products() {
  // reads the same "?search=" query param Header.jsx writes to —
  // the URL is the shared store between the two, no context/props needed
  const [searchParam] = useSearchParams();
  const srchTerm = searchParam.get("search");

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    // srchTerm in the key means each search term gets its own cache
    // entry — otherwise switching terms would show stale cached results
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
