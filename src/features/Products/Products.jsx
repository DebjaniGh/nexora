import "./Products.css";
import { products } from "../../data/products";
import { ProductCard } from "./ProductCard";

export function Products({ cart, addToCart, increaseQty, decreaseQty }) {
  const allProducts = products;
  return (
    <div className="products">
      {allProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cart={cart}
          addToCart={addToCart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
        />
      ))}
    </div>
  );
}
