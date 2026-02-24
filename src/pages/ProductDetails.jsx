import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import bags from "../data/bagsData";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = bags.find((item) => item.id === parseInt(id));
  if (!product) return <p className="not-found">Product not found</p>;

  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const productIndex = existingCart.findIndex((item) => item.id === product.id);
    if (productIndex >= 0) {
      // Increase quantity if already in cart
      existingCart[productIndex].quantity += parseInt(quantity);
    } else {
      existingCart.push({ ...product, quantity: parseInt(quantity) });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    navigate("/cart"); // Go to cart page after adding
  };

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-info">
        <p className="brand">{product.brand}</p>
        <h2>{product.name}</h2>

        <div className="rating">
          ⭐ {product.rating} / 5
          <span className="reviews">(128 Reviews)</span>
        </div>

        <h3 className="price">${product.price}</h3>

        <p className="description">{product.description}</p>

        <div className="extra-info">
          <p><strong>Material:</strong> {product.material}</p>
          <p><strong>Availability:</strong> <span className="in-stock">In Stock</span></p>
          <p><strong>Shipping:</strong> Free worldwide shipping</p>
          <p><strong>Returns:</strong> 30-day luxury return policy</p>
        </div>

        <div className="quantity-section">
          <label>Quantity:</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <div className="buttons">
          <button className="add-btn" onClick={handleAddToCart}>
            Add To Cart
          </button>

          <button
            className="buy-btn"
            onClick={() => {
              handleAddToCart(); 
              alert("Proceeding to checkout...");
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
