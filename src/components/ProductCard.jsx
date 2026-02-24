import { useNavigate } from "react-router-dom";

export default function ProductCard({ bag }) {
  const navigate = useNavigate();

  const addToCart = (e) => {
    e.stopPropagation(); // Prevent navigating to product page

    // Get existing cart from localStorage or empty array
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product is already in cart
    const productIndex = existingCart.findIndex((item) => item.id === bag.id);

    if (productIndex >= 0) {
      // Increment quantity if already in cart
      existingCart[productIndex].quantity += 1;
    } else {
      // Add new product with quantity = 1
      existingCart.push({ ...bag, quantity: 1 });
    }

    // Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(existingCart));

    // Navigate to cart page
    navigate("/cart");
  };

  return (
    <div className="card">
      {/* Clickable Image */}
      <div 
        className="card-image" 
        onClick={() => navigate(`/product/${bag.id}`)}
      >
        <img src={bag.image} alt={bag.name} />
        <div className="overlay">
          <button className="btn-overlay" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div className="card-info" onClick={() => navigate(`/product/${bag.id}`)}>
        <h3>{bag.name}</h3>
        <p className="price">${bag.price}</p>
      </div>
    </div>
  );
}
