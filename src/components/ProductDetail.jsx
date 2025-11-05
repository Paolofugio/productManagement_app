import React from 'react';
import { useParams } from 'react-router-dom';
import '../style.css';

function ProductDetail({ products, addToCart, updateQuantity }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Specifications:</strong> {product.specifications}</p>
      <p><strong>Rating:</strong> {product.rating}/5</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Quantity:</strong> {product.quantity}</p>
      <p><strong>Subtotal:</strong> ${product.price * product.quantity}</p>
      <button onClick={() => updateQuantity(product.id, -1)} disabled={product.quantity <= 0}>-</button>
      <button onClick={() => updateQuantity(product.id, 1)}>+</button>
      <button onClick={() => addToCart(product)} disabled={product.quantity <= 0}>Add to Cart</button>
    </div>
  );
}

export default ProductDetail;