import "./Products.css";
import { ProductCard } from "./ProductCard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "./products-api";

const CATEGORIES = ["AI Servers", "Workstations", "Storage"];

export function Products() {
  // "search" is read here but written by Header.jsx; "category" is both
  // read and written right here by the <select> below. Either way the URL
  // is the shared store — no context/props needed to pass the value around
  const [queryParam, setQueryParams] = useSearchParams();
  const srchTerm = queryParam.get("search") || "";
  const category = queryParam.get("category") || "";

  function handleCategoryChange(event) {
    const nextCategory = event.target.value;
    // rebuild params from the current ones so "search" survives —
    // setQueryParams replaces the whole query string, it doesn't merge
    // in just the one key you pass it
    const nextParams = new URLSearchParams(queryParam);
    if (nextCategory) {
      nextParams.set("category", nextCategory);
    } else {
      nextParams.delete("category");
    }
    setQueryParams(nextParams);
  }

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    // srchTerm and category both in the key means each combination gets
    // its own cache entry — otherwise switching either filter would
    // briefly show stale results cached under the previous filter
    queryKey: ["products", srchTerm, category],
    queryFn: () => fetchProducts(srchTerm, category),
  });

  return (
    <div className="container">
      {/* value/onChange here — not defaultValue — keeps the dropdown a
          controlled input driven by the URL, so a back/forward nav or a
          category change from elsewhere stays in sync with what's shown */}
      <div className="filters">
        <label htmlFor="category-filter" className="filters-label">
          Category
        </label>
        <select
          id="category-filter"
          className="category-filter"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p>Loading ...</p>}
      {error && <p>{error.message}</p>}
      {!isLoading && !error && (
        <div className="products">
          {products.length === 0 && (
            <p className="no-products-msg ">No Products found.</p>
          )}
          {products.length > 0 &&
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      )}
    </div>
  );
}
