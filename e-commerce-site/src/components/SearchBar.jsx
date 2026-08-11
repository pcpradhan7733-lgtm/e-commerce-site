import React, { useState } from 'react';

function SearchBar({ setProducts }) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    fetch(`https://dummyjson.com/products/search?q=${query}`)
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error("Search failed:", err));
  };

  const handleSort = () => {
    fetch('https://dummyjson.com/products?sortBy=title&order=asc')
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error("Sort failed:", err));
  };

  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder="Search products..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <button onClick={handleSearch}>🔍 Search</button>
      <button onClick={handleSort}>⬆️ Sort by Title</button>
    </div>
  );
}

export default SearchBar;
