// Utility functions for localStorage operations
export const saveExpensesToStorage = (expenses) => {
  try {
    localStorage.setItem('expenses', JSON.stringify(expenses));
    return true;
  } catch (error) {
    console.error('Error saving expenses:', error);
    return false;
  }
};

export const loadExpensesFromStorage = () => {
  try {
    const expenses = localStorage.getItem('expenses');
    return expenses ? JSON.parse(expenses) : [];
  } catch (error) {
    console.error('Error loading expenses:', error);
    return [];
  }
};

export const getCategories = () => {
  return [
    { id: 'food', name: 'Food', color: '#e74c3c' },
    { id: 'transport', name: 'Transport', color: '#3498db' },
    { id: 'bills', name: 'Bills', color: '#9b59b6' },
    { id: 'shopping', name: 'Shopping', color: '#f39c12' },
    { id: 'healthcare', name: 'Healthcare', color: '#2ecc71' },
    { id: 'entertainment', name: 'Entertainment', color: '#1abc9c' },
    { id: 'other', name: 'Other', color: '#95a5a6' }
  ];
};