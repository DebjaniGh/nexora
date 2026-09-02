import { Header } from "./features/Header/Header";
import { Hero } from "./features/Hero/Hero";
import { Products } from "./features/Products/Products";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <Hero />
      <Products />
    </CartProvider>
  );
}
