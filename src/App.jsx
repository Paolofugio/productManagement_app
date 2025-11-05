import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import AddProductForm from './components/AddProductForm';
import Cart from './components/Cart';

function App() {
  // Default products
  const defaultProducts = [
    {
      id: 1,
      name: 'MacBook Pro',
      category: 'Electronics',
      description: 'A powerful laptop for work and gaming.',
      specifications: '16GB RAM, 512GB SSD, Intel i7',
      rating: 4.5,
      price: 1200,
      quantity: 0,
      image:
        'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spaceblack-select-202410_FMT_WHH?wid=892&hei=820&fmt=jpeg&qlt=90',
    },
    {
      id: 2,
      name: 'iPhone 17',
      category: 'Electronics',
      description: 'The latest iPhone with advanced features.',
      specifications:
        '6.3 inch, 128GB/256GB/512GB, A16 Bionic chip, 5G capable',
      rating: 4.7,
      price: 999,
      quantity: 0,
      image:
        'https://m-cdn.phonearena.com/images/hubs/5214-image/Screenshot-2025-09-09-at-21.27.45.webp',
    },
    {
      id: 3,
      name: 'iPhone 17 Pro',
      category: 'Electronics',
      description: 'The ultimate iPhone experience.',
      specifications:
        '6.1 inch, 128GB/256GB/512GB/1TB, A16 Bionic chip, 5G capable, Pro Camera System',
      rating: 4.8,
      price: 1299,
      quantity: 0,
      image:
        'https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/2025/09/iphone-17-pro-header-final.jpg?w=1600&h=900&fit=crop',
    },
  ];

  // Load saved data or use defaults
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [filterCategory, setFilterCategory] = useState('');

  // Save to localStorage whenever products or cart change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Add new product
  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Update quantity
  const updateQuantity = (id, change) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + change) } : p
      )
    );
  };

  // Filter products
  const filteredProducts = filterCategory
    ? products.filter((p) => p.category === filterCategory)
    : products;

  // Compute total value
  const overallTotal = products.reduce(
    (total, p) => total + p.price * p.quantity,
    0
  );

  return (
    <div className="app">
      <Header />
      <div className="container">
        <Routes>
          {/* 🏠 HOME PAGE */}
          <Route
            path="/"
            element={
              <ProductList
                products={filteredProducts}
                setFilterCategory={setFilterCategory}
                addToCart={addToCart}
                updateQuantity={updateQuantity}
                overallTotal={overallTotal}
              />
            }
          />

          {/* 🛒 PRODUCT DETAIL PAGE */}
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                products={products}
                addToCart={addToCart}
                updateQuantity={updateQuantity}
              />
            }
          />

          {/* 🧾 CART PAGE */}
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

          {/* ➕ ADD PRODUCT PAGE */}
          <Route path="/add" element={<AddProductForm addProduct={addProduct} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
