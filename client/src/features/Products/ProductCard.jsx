import "./ProductCard.css";
import { CartContext } from "../../context/CartContext";
import { useContext } from "react";
import { Link } from "react-router-dom";

export function ProductCard({ product }) {
  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="product-card">
      <img className="product-img" src={product.image} alt={product.name} />
      <div className="name-and-desc">
        <p>{product.name}</p>
        <p>{product.category}</p>
      </div>

      <div className="details">
        <p>{product.processor}</p>
        <p>{product.gpu}</p>
        <p>{product.memory}</p>
        <p>{product.storage}</p>
      </div>

      <p className="price">{`Rs. ${product.price}`}</p>

      <div className="call-to-action">
        {!cartItem && (
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        )}
        {cartItem && (
          <div className="qty-controls">
            <button onClick={() => decreaseQty(product.id)}>-</button>
            <span>{cartItem.qty}</span>
            <button onClick={() => increaseQty(product.id)}>+</button>
          </div>
        )}
        <button> Compare</button>

        <Link className="view-details-btn" to={`/products/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}
