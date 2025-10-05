import React from 'react';
import { getCategories } from '../utils/storage';

const FilterExpenses = ({ filters, onFilterChange }) => {
  const categories = getCategories();

  const getMonths = () => {
    const months = [];
    const today = new Date();
    
    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      months.push({ value, label });
    }
    
    return months;
  };

  const handleCategoryChange = (e) => {
    onFilterChange('category', e.target.value);
  };

  const handleMonthChange = (e) => {
    onFilterChange('month', e.target.value);
  };

  const clearFilters = () => {
    onFilterChange('category', '');
    onFilterChange('month', '');
  };

  return (
    <div className="card">
      <h2>Filters</h2>
      <div className="filter-section">
        <select 
          value={filters.category} 
          onChange={handleCategoryChange}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select 
          value={filters.month} 
          onChange={handleMonthChange}
        >
          <option value="">All Months</option>
          {getMonths().map(month => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>

        {(filters.category || filters.month) && (
          <button className="btn btn-warning" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterExpenses;