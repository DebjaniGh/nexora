import { useContext } from "react";
import "./CartPanel.css";
import { CartContext } from "../../context/CartContext";
// rendered as a sibling of the cart trigger button in Header, not a child of it —
// nesting it inside the button would make clicks inside the panel bubble up
// and immediately re-close it
export function CartPanel() {
  const { cart, increaseQty, decreaseQty, deleteItem } =
    useContext(CartContext);
  const isCartEmpty = cart.length === 0;

  return (
    <div className="cart-panel">
      {isCartEmpty ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img className="item-img" src={item.image} alt={item.name} />
              <div className="item-details">
                <div className="item-name">{item.name}</div>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>Qty: {item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                  <button onClick={() => deleteItem(item.id)}>🗑️</button>
                </div>
                <div className="item-price">Rs. {item.qty * item.price}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
