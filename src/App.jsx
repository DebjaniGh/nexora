import { Header } from "./features/Header/Header";
import { Hero } from "./features/Hero/Hero";
import { Products } from "./features/Products/Products";
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]); // state for shopping cart

  function addToCart(product) {
    setCart((prevCart) => {
      // does this product already exist in the card
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        // rebuild the whole cart[] and increse the qty of the existing product
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  }

  function increaseQty(id) {
    setCart((prevCart) => {
      return prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      );
    });
  }

  function decreaseQty(id) {
    setCart((prevCart) => {
      return prevCart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0);
    });
  }

  return (
    <>
      <Header cart={cart} />
      <Hero />
      <Products
        cart={cart}
        addToCart={addToCart}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
      />
    </>
  );
}
