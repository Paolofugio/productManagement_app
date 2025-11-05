import React from 'react';
import '../style.css';

function Cart({ cart, setCart }) {
  // Compute total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 🗑️ Delete one item
  const handleDelete = (indexToRemove) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // 🧹 Clear all items
  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear the entire cart?')) {
      setCart([]);
      localStorage.removeItem('cart');
    }
  };

  return (
    <div className="cart-container">
      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <div className="cart-info">
                  <strong>{item.name}</strong> - ${item.price}
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <h3>Total: ${total}</h3>
            <button className="clear-btn" onClick={handleClearCart}>
              🧹 Clear All
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
