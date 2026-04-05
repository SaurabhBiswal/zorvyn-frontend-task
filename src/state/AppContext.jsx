import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const AppContext = createContext();

const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2026-04-01', amount: 3500, category: 'Salary', type: 'income', merchant: 'Zorvyn Inc.' },
  { id: 2, date: '2026-04-02', amount: 120, category: 'Food', type: 'expense', merchant: 'Cloud Bistro' },
  { id: 3, date: '2026-04-02', amount: 850, category: 'Rent', type: 'expense', merchant: 'Skyline Properties' },
  { id: 4, date: '2026-04-03', amount: 45, category: 'Transport', type: 'expense', merchant: 'Uber' },
  { id: 5, date: '2026-04-04', amount: 200, category: 'Entertainment', type: 'expense', merchant: 'Netflix' },
  { id: 6, date: '2026-04-05', amount: 1500, category: 'Freelance', type: 'income', merchant: 'Graphic Design Project' },
  { id: 7, date: '2026-04-05', amount: 80, category: 'Utilities', type: 'expense', merchant: 'Electric Grid' },
  { id: 8, date: '2026-04-06', amount: 300, category: 'Investment', type: 'income', merchant: 'Stock Dividend' },
];

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('zorvyn_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [role, setRole] = useState('Admin'); // Default to Admin for demonstration
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, amount-desc, amount-asc
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('zorvyn_theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('zorvyn_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('zorvyn_theme', theme);
  }, [theme]);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(t => {
      const matchesSearch = t.merchant.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      const matchesType = filterType === 'All' || t.type === filterType;
      return matchesSearch && matchesCategory && matchesType;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc': return new Date(a.date) - new Date(b.date);
        case 'amount-desc': return b.amount - a.amount;
        case 'amount-asc': return a.amount - b.amount;
        case 'date-desc':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });
  }, [transactions, searchQuery, filterCategory, filterType, sortBy]);

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = income - expenses;
    
    // Group by category
    const categoryData = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
      }, {});

    const formattedCategoryData = Object.keys(categoryData).map(name => ({
      name,
      value: categoryData[name]
    })).sort((a, b) => b.value - a.value);

    return { income, expenses, balance, categoryData: formattedCategoryData };
  }, [transactions]);

  const addTransaction = (newTx) => {
    if (role !== 'Admin') return;
    setTransactions(prev => [{ ...newTx, id: Date.now() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Date', 'Amount', 'Category', 'Type', 'Merchant'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => `${t.id},${t.date},${t.amount},${t.category},${t.type},"${t.merchant}"`)
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'zorvyn_transactions_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppContext.Provider value={{
      transactions: filteredTransactions,
      allTransactions: transactions,
      role,
      setRole,
      searchQuery,
      setSearchQuery,
      filterCategory,
      setFilterCategory,
      filterType,
      setFilterType,
      sortBy,
      setSortBy,
      theme,
      setTheme,
      stats,
      addTransaction,
      deleteTransaction,
      exportToCSV
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
