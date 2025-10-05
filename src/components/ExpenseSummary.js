import React from 'react';
import { getCategories } from '../utils/storage';

const ExpenseSummary = ({ expenses }) => {
  const categories = getCategories();

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const expensesByCategory = categories.map(category => {
    const total = expenses
      .filter(expense => expense.category === category.id)
      .reduce((sum, expense) => sum + expense.amount, 0);
    return { ...category, total };
  }).filter(cat => cat.total > 0);

  const expensesByMonth = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    if (!acc[monthYear]) {
      acc[monthYear] = { name: monthName, total: 0 };
    }
    acc[monthYear].total += expense.amount;
    return acc;
  }, {});

  const formatAmount = (amount) => {
    return `$${amount.toFixed(2)}`;
  };

  return (
    <div className="card">
      <h2>Summary</h2>
      
      <div className="summary-grid">
        <div className="summary-card">
          <h3>Total Spent</h3>
          <div className="amount">{formatAmount(totalSpent)}</div>
        </div>
        <div className="summary-card">
          <h3>Total Expenses</h3>
          <div className="amount">{expenses.length}</div>
        </div>
      </div>

      {expensesByCategory.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h3>By Category</h3>
          {expensesByCategory.map(cat => (
            <div key={cat.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '8px 0',
              borderBottom: '1px solid #eee'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div 
                  style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: cat.color,
                    borderRadius: '50%'
                  }}
                ></div>
                <span>{cat.name}</span>
              </div>
              <span style={{ fontWeight: 'bold' }}>{formatAmount(cat.total)}</span>
            </div>
          ))}
        </div>
      )}

      {Object.keys(expensesByMonth).length > 0 && (
        <div>
          <h3>By Month</h3>
          {Object.entries(expensesByMonth)
            .sort(([a], [b]) => b.localeCompare(a))
            .map(([month, data]) => (
              <div key={month} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: '1px solid #eee'
              }}>
                <span>{data.name}</span>
                <span style={{ fontWeight: 'bold' }}>{formatAmount(data.total)}</span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ExpenseSummary;