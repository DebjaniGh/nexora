import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import { useQuery } from "@tanstack/react-query";
import procIcon from "../../../assets/tech-icon-001.jpg";
import gpuIcon from "../../../assets/video-card.png";
import memoryIcon from "../../../assets/tech-icon-008.jpg";
import storageIcon from "../../../assets/tech-icon-002.jpg";
import { fetchProduct } from "./product-details-api";

export function ProductDetails() {
  // :id comes from the URL (see routeConfig in App.jsx), not from props —
  // this page has no parent that "knows" which product to show
  const { id } = useParams();

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id], // separate cache data for each product
    queryFn: () => fetchProduct(id),
    staleTime: 5 * 60 * 1000, // data considered fresh for 5 min
  });

  return (
    <div className="product-details-container">
      {isLoading && <p>Loading ...</p>}
      {error && <p>{error.message}</p>}

      {/* data is undefined until the fetch resolves, so this branch
          must stay the only place that reads product.<field> */}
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
