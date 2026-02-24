import { useState, useEffect } from "react";

export default function Cart() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [total, setTotal] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    const newTotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(newTotal);
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleQuantityChange = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: parseInt(qty) } : item
      )
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setProcessing(true);

    // Simulate payment delay
    setTimeout(() => {
      setProcessing(false);
      setPaymentSuccess(true);
      setCartItems([]);
      localStorage.setItem("cart", JSON.stringify([]));

      // Hide balloon after 3 seconds
      setTimeout(() => setPaymentSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 && !paymentSuccess && <p>Add luxury bags to start shopping.</p>}

      <div className="cart-items">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="item-info">
              <h3>{item.name}</h3>
              <p>Brand: {item.brand}</p>
              <p>Price: ${item.price}</p>
              <div className="quantity-control">
                <label>Qty: </label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                />
              </div>
              <button className="remove-btn" onClick={() => handleRemove(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <div className="cart-summary">
          <h3>Total: ${total}</h3>
          <button className="checkout-btn" onClick={handleCheckout} disabled={processing}>
            {processing ? "Processing Payment..." : "Checkout"}
          </button>
        </div>
      )}

      {/* Floating Payment Balloon */}
      {paymentSuccess && (
        <div className="payment-balloon">
          🎈 Payment Successful! 🎈
        </div>
      )}
    </div>
  );
}
