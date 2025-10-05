import React, { useState, useEffect } from 'react';
import { getCategories } from '../utils/storage';

const ExpenseForm = ({ expense, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    amount: '',
    date: new Date().toISOString().split('T')[0],
    note: '',
    category: 'food'
  });
  const [errors, setErrors] = useState({});

  const categories = getCategories();

  useEffect(() => {
    if (expense) {
      setFormData({
        amount: expense.amount.toString(),
        date: expense.date,
        note: expense.note,
        category: expense.category
      });
    }
  }, [expense]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.amount || isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    if (!formData.note.trim()) {
      newErrors.note = 'Please enter a note';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Play sound when adding/updating expense
      if (window.playAddSound) {
        window.playAddSound();
      }
      
      onSave({
        ...formData,
        amount: parseFloat(formData.amount),
        id: expense ? expense.id : Date.now().toString()
      });
      
      if (!expense) {
        // Reset form if it's a new expense
        setFormData({
          amount: '',
          date: new Date().toISOString().split('T')[0],
          note: '',
          category: 'food'
        });
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="card">
      <h2>{expense ? '✏️ Edit Expense' : '💰 Add New Expense'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            placeholder="0.00"
          />
          {errors.amount && <div className="error">{errors.amount}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <div className="error">{errors.date}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="note">Note</label>
          <textarea
            id="note"
            name="note"
            value={formData.note}
            onChange={handleChange}
            rows="3"
            placeholder="What was this expense for?"
          />
          {errors.note && <div className="error">{errors.note}</div>}
        </div>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary">
            {expense ? '🔄 Update Expense' : '✅ Add Expense'}
          </button>
          {expense && (
            <button type="button" className="btn btn-warning" onClick={onCancel}>
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;