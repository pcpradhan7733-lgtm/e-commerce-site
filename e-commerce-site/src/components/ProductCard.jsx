import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', item: product });
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="product-card">
      <div className="product-badge">New</div>
      <div className="product-image">
        <img src={product.thumbnail || product.image} alt={product.title || product.name} />
      </div>
      <h3 className="product-title">{product.title || product.name}</h3>
      <p className="product-price">₹{product.price.toLocaleString('en-IN')}</p>
      <button 
        className={`add-btn ${isAdding ? 'added' : ''}`} 
        onClick={handleAddToCart}
        disabled={isAdding}
      >
        {isAdding ? "✓ Added!" : "🛒 Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
