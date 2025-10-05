import React from 'react';
import { getCategories } from '../utils/storage';

const ExpenseList = ({ expenses, onEdit, onDelete, filters }) => {
  const categories = getCategories();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return `$${amount.toFixed(2)}`;
  };

  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId) || categories[categories.length - 1];
  };

  const filteredExpenses = expenses.filter(expense => {
    if (filters.category && expense.category !== filters.category) {
      return false;
    }
    if (filters.month) {
      const expenseMonth = new Date(expense.date).getMonth() + 1;
      const expenseYear = new Date(expense.date).getFullYear();
      const [filterYear, filterMonth] = filters.month.split('-');
      return expenseMonth === parseInt(filterMonth) && expenseYear === parseInt(filterYear);
    }
    return true;
  });

  if (filteredExpenses.length === 0) {
    return (
      <div className="card">
        <h2>Expenses</h2>
        <div className="loading">No expenses found. Add your first expense!</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Expenses ({filteredExpenses.length})</h2>
      <div>
        {filteredExpenses.map(expense => {
          const category = getCategoryInfo(expense.category);
          return (
            <div key={expense.id} className="expense-item">
              <div className="expense-details">
                <div>
                  <span 
                    className="expense-category"
                    style={{ backgroundColor: category.color, color: 'white' }}
                  >
                    {category.name}
                  </span>
                  <span>{formatDate(expense.date)}</span>
                </div>
                <div className="expense-note">{expense.note}</div>
              </div>
              <div className="expense-amount">{formatAmount(expense.amount)}</div>
              <div className="expense-actions">
                <button 
                  className="btn btn-success"
                  onClick={() => onEdit(expense)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={() => onDelete(expense.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpenseList;