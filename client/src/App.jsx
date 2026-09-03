import { Header } from "./features/Header/Header";
import { Hero } from "./features/Hero/Hero";
import { Products } from "./features/Products/Products";
import { CartProvider } from "./context/CartContext";
import { BrowserRouter, useRoutes } from "react-router-dom";
import { ProductDetails } from "./features/Products/ProductDetails/ProductDetails";

// data-driven route table, fed to useRoutes() instead of nested <Route> JSX
const routeConfig = [
  {
    path: "/",
    element: (
      <>
        <Hero />
        <Products />
      </>
    ),
  },

  {
    path: "/products/:id",
    element: <ProductDetails />,
  },
];

function AppRoutes() {
  const routes = useRoutes(routeConfig);

  return (
    <CartProvider>
      <Header />
      {routes}
    </CartProvider>
  );
}
/** first render BrowserRouter to establish the router context,
 * then AppRoutes will render,
 * then call useRoutes - useRoutes needs to read router context
 * which only BR provides, so BR must render first
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
