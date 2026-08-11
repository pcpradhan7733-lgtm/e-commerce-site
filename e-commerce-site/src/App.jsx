// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AuthProvider, CartProvider, CouponProvider, useAuth } from './context'; 
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import FilterNav from './components/FilterNav';
import CartSummary from './components/CartSummary';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import SearchBar from './components/SearchBar'; 
import './App.css';

function AppContent() {
  const { user, logout } = useAuth();
  const [filter, setFilter] = useState('all');
  const [showRegister, setShowRegister] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });
  }, []);

  if (!user) {
    return showRegister ? (
      <Register onSwitch={() => setShowRegister(false)} />
    ) : (
      <Login onSwitch={() => setShowRegister(true)} />
    );
  }

  // Admin role view
  if (user.role === 'admin') {
    return <AdminDashboard onLogout={logout} />;
  }

  const filteredProducts = products.filter(product => {
  if (filter === 'all') return true;
  return product.category.toLowerCase().includes(filter.toLowerCase());
});

  return (
    <CouponProvider>
      <div className="app">
       <header className="header">
           <div className="logo-container">
             <img src="/assets/logo.png" alt="App Logo" className="logo-img" />
              <h1 className="logo-text">🛍️ E-Shopping Cart</h1>
           </div>
           <CartSummary onLogout={logout} />
        </header>

        
        <FilterNav filter={filter} setFilter={setFilter} />
        <SearchBar setProducts={setProducts} /> {/* ✅ added here */}

        <div className="products-info">
          {loading ? <p>Loading products...</p> : <p>Showing {filteredProducts.length} products</p>}
        </div>
        
        <main className="grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-products">No products found in this category.</p>
          )}
        </main>
        
        <section className="cart-section">
          <Cart />
        </section>
      </div>
    </CouponProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
