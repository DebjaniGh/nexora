import "./Products.css";
import { ProductCard } from "./ProductCard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "./products-api";

const CATEGORIES = ["AI Servers", "Workstations", "Storage"];
const SORTPRICEVALUES = [
  { key: "price-asc", value: "Price: Low to High" },
  { key: "price-desc", value: "Price: High to Low" },
];

export function Products() {
  // "search" is read here but written by Header.jsx; "category" is both
  // read and written right here by the <select> below. Either way the URL
  // is the shared store — no context/props needed to pass the value around
  const [queryParam, setQueryParams] = useSearchParams();
  const srchTerm = queryParam.get("search") || "";
  const category = queryParam.get("category") || "";
  const sort = queryParam.get("sort") || "";
  const page = queryParam.get("page") || 1;
  const limit = 6; //initial value of no of products to be shown on each page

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
    nextParams.set("page", 1); // whenever category changes, reset page to 1
    setQueryParams(nextParams);
  }

  function handleSortFilterChange(event) {
    const nextSort = event.target.value;
    const nextParams = new URLSearchParams(queryParam);
    if (nextSort) {
      nextParams.set("sort", nextSort);
    } else {
      nextParams.delete("sort");
    }
    nextParams.set("page", 1); // whenever sort changes, reset page to 1
    setQueryParams(nextParams);
  }

  function goToNextPage() {
    const nextParams = new URLSearchParams(queryParam);
    nextParams.set("page", Number(page) + 1);
    setQueryParams(nextParams);
  }

  function goToPreviousPage() {
    const nextParams = new URLSearchParams(queryParam);
    nextParams.set("page", Number(page) - 1);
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
    queryKey: ["products", srchTerm, category, sort, page, limit],
    queryFn: () => fetchProducts(srchTerm, category, sort, page, limit),
  });

  const currPage = products?.paginationMetaData?.page;
  const totalPages = products?.paginationMetaData?.totalPages;

  return (
    <div className="container">
      <div className="all-filters">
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

        <div className="filters">
          <label htmlFor="sort-filter" className="filters-label">
            Sort
          </label>
          <select
            id="sort-filter"
            className="category-filter"
            value={sort}
            onChange={handleSortFilterChange}
          >
            <option value="">Default</option>
            {SORTPRICEVALUES.map((option) => (
              <option key={option.key} value={option.key}>
                {option.value}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && <p>Loading ...</p>}
      {error && <p>{error.message}</p>}
      {!isLoading && !error && (
        <div className="container">
          <div className="products">
            {products.data.length === 0 && (
              <p className="no-products-msg ">No Products found.</p>
            )}
            {products.data.length > 0 &&
              products.data.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
          <div className="pagination-controls">
            <button onClick={goToPreviousPage} disabled={currPage === 1}>
              Previous Page
            </button>
            <span>
              Page {currPage} of {totalPages}{" "}
            </span>
            <button onClick={goToNextPage} disabled={currPage === totalPages}>
              Next Page
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
