import React, { useState } from 'react';
import '../style.css';

function AddProductForm({ addProduct }) {
  const [formData, setFormData] = useState({
    name: '', category: '', description: '', specifications: '', rating: '', price: '', quantity: '', image: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (!formData[key]) newErrors[key] = 'This field is required';
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    addProduct({ ...formData, price: parseFloat(formData.price), quantity: parseInt(formData.quantity), rating: parseFloat(formData.rating) });
    setFormData({ name: '', category: '', description: '', specifications: '', rating: '', price: '', quantity: '', image: '' });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      {Object.keys(formData).map(key => (
        <div key={key}>
          <label>{key.charAt(0).toUpperCase() + key.slice(1)}:</label>
          <input type={key === 'price' || key === 'quantity' || key === 'rating' ? 'number' : 'text'} name={key} value={formData[key]} onChange={handleChange} />
          {errors[key] && <span className="error">{errors[key]}</span>}
        </div>
      ))}
      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProductForm;