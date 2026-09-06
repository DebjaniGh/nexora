import { useContext, useEffect, useState } from "react";
import cartIcon from "../../assets/shopping-cart.png";
import { CartContext } from "../../context/CartContext";
import "./Header.css";
import { CartPanel } from "./CartPanel";
import { useSearchParams } from "react-router-dom";

const desktopNavLinks = [
  { label: "AI Servers", href: "/ai-search" },
  { label: "Workstations", href: "/workstation" },
  { label: "Storage", href: "/storage" },
];

export function Header() {
  // state
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const [isCartPanelOpen, setCartPanelOpen] = useState(false);
  const [srchTerm, setSrchTerm] = useState("");
  // only the setter is used here — the current "?search=" value is read
  // by Products.jsx via its own useSearchParams() call, not passed as a prop
  const [queryParam, setQueryParams] = useSearchParams();

  const { cart } = useContext(CartContext);
  const numItems = cart.reduce((total, item) => total + item.qty, 0);

  // debounce: only push srchTerm into the URL 500ms after the user stops
  // typing, so Products doesn't refetch on every keystroke. Each keystroke
  // re-runs the effect, and the cleanup cancels the previous pending timer
  // before it fires — only the last one in a burst actually calls
  // setQueryParams.
  useEffect(() => {
    const timer = setTimeout(() => {
      const nextParams = new URLSearchParams(queryParam);
      if (srchTerm) {
        nextParams.set("search", srchTerm);
      } else {
        nextParams.delete("search");
      }
      nextParams.set("page", 1); // if query changes, reset page to 1
      setQueryParams(nextParams);
    }, 500);

    // cleanup fn
    return () => {
      clearTimeout(timer);
    };
  }, [srchTerm]);

  // JSX
  return (
    <>
      {/* Logo     Navigation Links          Carticon UserMenu */}
      <header className="navbar">
        <div className="logo">NEXORA</div>

        {/* Desktop Navigation starts */}
        <div className="desktop-nav">
          <nav className="desktop-links">
            {desktopNavLinks.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <div className="desktop-actions">
            <input
              className="search-products"
              type="text"
              placeholder="Search products ..."
              value={srchTerm}
              onChange={(event) => setSrchTerm(event.target.value)}
            />
            <button
              className="cart-icon"
              onClick={() => setCartPanelOpen((open) => !open)}
            >
              <span>
                <img
                  className="cart-icon-img"
                  src={cartIcon}
                  alt="shopping-cart"
                />
                {numItems}
              </span>
            </button>
            {isCartPanelOpen && <CartPanel />}
            <button
              className="usermenu-btn"
              onClick={() => setUserMenuOpen((open) => !open)}
            >
              👤
            </button>
            {isUserMenuOpen && (
              <div className="user-dropdown">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
              </div>
            )}
          </div>
        </div>
        {/* Desktop Navigation ends */}

        {/* when you click on this on a mobile layout, 
        it will display the nav links and actions buttons */}
        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          ☰
        </button>

        {/* Mobile Navigation starts */}
        {isMobileMenuOpen && (
          <nav className="mobile-nav">
            <div className="mobile-primary-links">
              {desktopNavLinks.map(({ label, href }) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
            <div className="mobile-utility-links">
              <a href="/cart"> 🛒</a>
              <div className="mobile-user-menu">
                <button
                  className="usermenu-btn"
                  onClick={() => setUserMenuOpen((open) => !open)}
                >
                  👤
                </button>
                {isUserMenuOpen && (
                  <div className="user-dropdown-mobile">
                    <button className="login-btn">Login</button>
                    <button className="signup-btn">Sign Up</button>
                  </div>
                )}
              </div>
            </div>
          </nav>
        )}
        {/* Mobile Navigation ends */}
      </header>
    </>
  );
}
