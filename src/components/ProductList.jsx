import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

function ProductList({ products, setFilterCategory, addToCart, updateQuantity, overallTotal }) {
  return (
    <div className="product-list">
      <h2>Available Products</h2>

      <div className="filter-container">
        <label>Filter by Category: </label>
        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Appliances">Appliances</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h3>{product.name}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-description">{product.description}</p>
            <p className="product-price">${product.price}</p>

            <div className="product-buttons">
              <button onClick={() => addToCart(product)}>Add to Cart</button>
              <Link to={`/product/${product.id}`} className="details-link">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="total-value">
        <h3>Overall Total: ${overallTotal}</h3>
      </div>
    </div>
  );
}

export default ProductList;
