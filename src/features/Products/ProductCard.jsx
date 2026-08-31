import "./ProductCard.css";

export function ProductCard({ product }) {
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
        <a href="/view-details">View Details</a>
        <a href="/compare">Add To Compare</a>
      </div>
    </div>
  );
}
