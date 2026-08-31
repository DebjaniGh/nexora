import { Header } from "./features/Header/Header";
import { Hero } from "./features/Hero/Hero";
import { Products } from "./features/Products/Products";
import { CartContext } from "./context/CartContext";
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  }

  function increaseQty(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }

  function decreaseQty(id) {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  }

  function deleteItem(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increaseQty, decreaseQty, deleteItem }}
    >
      <Header />
      <Hero />
      <Products />
    </CartContext.Provider>
  );
}
