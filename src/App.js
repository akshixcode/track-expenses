import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import FilterExpenses from './components/FilterExpenses';
import { saveExpensesToStorage, loadExpensesFromStorage } from './utils/storage';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    month: ''
  });

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const loadedExpenses = loadExpensesFromStorage();
    setExpenses(loadedExpenses);
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    saveExpensesToStorage(expenses);
  }, [expenses]);

  const handleAddExpense = (expenseData) => {
    if (editingExpense) {
      // Update existing expense
      setExpenses(prev => 
        prev.map(exp => 
          exp.id === editingExpense.id ? { ...expenseData } : exp
        )
      );
      setEditingExpense(null);
    } else {
      // Add new expense
      setExpenses(prev => [...prev, { ...expenseData }]);
    }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
  };

  const handleDeleteExpense = (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(prev => prev.filter(exp => exp.id !== expenseId));
    }
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>💰 Personal Expense Tracker</h1>
        <p>Track and manage your expenses easily</p>
      </div>

      <div className="app-layout">
        <div>
          <ExpenseForm 
            expense={editingExpense}
            onSave={handleAddExpense}
            onCancel={handleCancelEdit}
          />
          <ExpenseSummary expenses={expenses} />
        </div>
        
        <div>
          <FilterExpenses 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          <ExpenseList 
            expenses={expenses}
            onEdit={handleEditExpense}
            onDelete={handleDeleteExpense}
            filters={filters}
          />
        </div>
      </div>
    </div>
  );
}

export default App;