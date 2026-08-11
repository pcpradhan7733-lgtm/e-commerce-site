import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCoupon } from '../context/CouponContext';
import './Cart.css';

function Cart() {
  const { items, total, dispatch } = useCart();
  const { code, discount, finalTotal, message, isValid, applyCoupon, removeCoupon } = useCoupon();
  const [inputCode, setInputCode] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-icon">🛒</div>
        <p>Your cart is empty.</p>
        <p className="empty-sub">Add some products to get started!</p>
      </div>
    );
  }

  const handleApply = () => {
    applyCoupon(inputCode);
    setInputCode('');
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      dispatch({ type: 'CLEAR_CART' });
      removeCoupon();
      setIsCheckingOut(false);
      alert("✓ Thank you for your purchase! Order placed successfully.");
    }, 1500);
  };

  const updateQuantity = (id, change) => {
    const item = items.find(i => i.id === id);
    if (item) {
      const newQty = item.quantity + change;
      dispatch({ type: 'UPDATE_QUANTITY', id, quantity: newQty });
    }
  };

  const savings = discount;

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛍️ Shopping Cart ({items.length} items)</h2>
      
      <div className="coupon-section">
        {!code ? (
          <>
            <input 
              type="text" 
              placeholder="Enter coupon (e.g., SAVE10, DIWALI50)" 
              className="coupon-input"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            />
            <button className="apply-btn" onClick={handleApply}>Apply Code</button>
          </>
        ) : (
          <div className="coupon-active">
            <span>✓ Code: <strong>{code}</strong></span>
            <button className="remove-coupon-btn" onClick={removeCoupon}>✕ Remove</button>
          </div>
        )}
        <p className={`coupon-message ${isValid ? 'success' : 'error'}`}>
          {message}
        </p>
      </div>

      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-left">
              <span className="cart-image">{item.image}</span>
              <div className="cart-details">
                <span className="cart-name">{item.name}</span>
                <span className="cart-price-small">₹{item.price.toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div className="cart-item-right">
              <div className="quantity-controls">
                <button 
                  className="qty-btn" 
                  onClick={() => updateQuantity(item.id, -1)}
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button 
                  className="qty-btn" 
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>
              
              <span className="cart-line-total">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              
              <button 
                className="remove-btn"
                onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>₹{total.toLocaleString('en-IN')}</span>
        </div>
        {discount > 0 && (
          <div className="total-row discount-row">
            <span>💰 Discount ({code}):</span>
            <span>-₹{savings.toLocaleString('en-IN')}</span>
          </div>
        )}
        {discount > 0 && (
          <div className="total-row savings-row">
            <span>✓ You Save:</span>
            <span>₹{savings.toLocaleString('en-IN')}</span>
          </div>
        )}
        <div className="total-row final-row">
          <span>💳 Total:</span>
          <span>₹{finalTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <button 
        className={`checkout-btn ${isCheckingOut ? 'loading' : ''}`}
        onClick={handleCheckout}
        disabled={isCheckingOut}
      >
        {isCheckingOut ? "⏳ Processing..." : "💳 Proceed to Checkout"}
      </button>
    </div>
  );
}

export default Cart;