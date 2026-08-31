import "./Products.css";
import { products } from "../../data/products";
import { ProductCard } from "./ProductCard";

export function Products() {
  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
