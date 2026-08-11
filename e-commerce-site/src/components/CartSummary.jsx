import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './CartSummary.css';

function CartSummary({ onLogout }) {
  const { itemCount } = useCart();
  const { user } = useAuth();

  return (
    <div className="cart-summary">
      <div className="user-info">
        {user && <span className="user-name">👤 {user.name}</span>}
      </div>
      <div className="cart-icon-container">
        <span className="cart-icon">🛒</span>
        <span className="cart-count">{itemCount}</span>
      </div>
      {user && (
        <button className="logout-btn" onClick={onLogout}>
          🚪 Logout
        </button>
      )}
    </div>
  );
}

export default CartSummary;