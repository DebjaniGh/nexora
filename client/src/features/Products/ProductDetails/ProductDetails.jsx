import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import { useQuery } from "@tanstack/react-query";
import procIcon from "../../../assets/tech-icon-001.jpg";
import gpuIcon from "../../../assets/video-card.png";
import memoryIcon from "../../../assets/tech-icon-008.jpg";
import storageIcon from "../../../assets/tech-icon-002.jpg";

async function fetchProduct(id) {
  const url = `http://localhost:3000/api/products/${id}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("failed to load product details");
  }

  return response.json();
}

export function ProductDetails() {
  const { id } = useParams();

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id], // separate cache data for each product
    queryFn: () => fetchProduct(id),
  });

  return (
    <div className="product-details-container">
      {isLoading && <p>Loading ...</p>}
      {error && <p>{error.message}</p>}

      {!isLoading && !error && (
        <div className="product-details">
          <img
            className="product-details__image"
            src={product.image}
            alt={`hi-res image of ${product.name}`}
          />

          <div className="product-details__info">
            <p className="product-details__info_category">{product.category}</p>

            <p className="product-details__info_name">{product.name}</p>

            <br></br>
            <div className="product-details__other_info">
              <div className="product-details__other_info_section">
                <span>
                  <img src={procIcon} alt="processor-icon" />
                </span>
                <div>
                  <span className="spec-label">Processor</span>
                  <span className="spec-value">{product.processor}</span>
                </div>
              </div>

              <div className="product-details__other_info_section">
                <span>
                  <img src={gpuIcon} alt="gpu-icon" />
                </span>
                <div>
                  <span className="spec-label">GPU</span>
                  <span className="spec-value">{product.gpu}</span>
                </div>
              </div>

              <div className="product-details__other_info_section">
                <span>
                  <img src={memoryIcon} alt="memory-icon" />
                </span>
                <div>
                  <span className="spec-label">Memory</span>
                  <span className="spec-value">{product.memory}</span>
                </div>
              </div>

              <div className="product-details__other_info_section">
                <span>
                  <img src={storageIcon} alt="storage-icon" />
                </span>
                <div>
                  <span className="spec-label">Storage</span>
                  <span className="spec-value">{product.storage}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="product-details__purchase">
            <p className="product-details_price">Rs. {product.price}</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
        </div>
      )}
    </div>
  );
}
