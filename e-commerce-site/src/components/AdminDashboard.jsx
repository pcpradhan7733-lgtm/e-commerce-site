import React, { useState } from 'react';

function AdminDashboard({ onLogout }) {
  const [title, setTitle] = useState('');
  const [productId, setProductId] = useState('');

  const addProduct = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
      .then(res => res.json())
      .then(data => console.log("✅ Added:", data));
  };

  const updateProduct = () => {
    if (!productId) return alert("Enter product ID to update");
    fetch(`https://dummyjson.com/products/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
      .then(res => res.json())
      .then(data => console.log("✏️ Updated:", data));
  };

  const deleteProduct = () => {
    if (!productId) return alert("Enter product ID to delete");
    fetch(`https://dummyjson.com/products/${productId}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(data => console.log("🗑️ Deleted:", data));
  };

  return (
    <div className="admin-dashboard">
      <h2>👨‍💼 Admin Dashboard</h2>
      <input 
        type="text" 
        placeholder="Product title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Product ID" 
        value={productId} 
        onChange={(e) => setProductId(e.target.value)} 
      />
      <button onClick={addProduct}>➕ Add Product</button>
      <button onClick={updateProduct}>✏️ Update Product</button>
      <button onClick={deleteProduct}>🗑️ Delete Product</button>
      <button onClick={onLogout}>🚪 Logout</button>
    </div>
  );
}

export default AdminDashboard;
