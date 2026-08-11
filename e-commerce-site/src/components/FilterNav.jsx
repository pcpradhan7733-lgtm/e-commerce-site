import React from 'react';
import './FilterNav.css';

function FilterNav({ filter, setFilter }) {
  const filters = ['all', 'men', 'women'];
  
  return (
    <nav className="filter-nav">
      {filters.map(f => (
        <button
          key={f}
          className={`nav-btn ${filter === f ? 'active' : ''}`}
          onClick={() => setFilter(f)}
        >
          {f === 'all' && '🏪 All Products'}
          {f === 'men' && '👨 Men'}
          {f === 'women' && '👩 Women'}
        </button>
      ))}
    </nav>
  );
}

export default FilterNav;