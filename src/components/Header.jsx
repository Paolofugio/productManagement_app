import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

function Header() {
  return (
    <header>
      <h1>Product Management App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/add">Add Product</Link>
      </nav>
    </header>
  );
}

export default Header;
