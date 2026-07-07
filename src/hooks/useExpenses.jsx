import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { isSameMonth, monthKey } from '../utils/formatters';

const ExpenseContext = createContext(null);

let idCounter = Date.now();
function makeId() {
  idCounter += 1;
  return `exp_${idCounter}`;
}

// Seed data so the app never opens to a completely empty state on a
// fresh clone — feels like a real ledger someone has already been using.
const SEED_EXPENSES = [
  { id: makeId(), title: 'Grocery run', amount: 54.2, category: 'Food', date: daysAgo(2) },
  { id: makeId(), title: 'Metro pass', amount: 30, category: 'Travel', date: daysAgo(4) },
  { id: makeId(), title: 'Sneakers', amount: 78.5, category: 'Shopping', date: daysAgo(6) },
  { id: makeId(), title: 'Electricity bill', amount: 62.1, category: 'Bills', date: daysAgo(9) },
  { id: makeId(), title: 'Movie night', amount: 24, category: 'Entertainment', date: daysAgo(11) },
  { id: makeId(), title: 'Online course', amount: 45, category: 'Education', date: daysAgo(15) },
];

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useLocalStorage('ledger_expenses', SEED_EXPENSES);
  const [budget, setBudget] = useLocalStorage('ledger_budget', 600);

  const addExpense = useCallback((expense) => {
    setExpenses((prev) => [{ ...expense, id: makeId() }, ...prev]);
  }, [setExpenses]);

  const updateExpense = useCallback((id, updates) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  }, [setExpenses]);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, [setExpenses]);

  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const thisMonth = expenses
      .filter((e) => isSameMonth(e.date))
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const categoriesUsed = new Set(expenses.map((e) => e.category));

    const recent = [...expenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    const byCategory = {};
    expenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount);
    });

    const byMonth = {};
    expenses.forEach((e) => {
      const key = monthKey(e.date);
      byMonth[key] = (byMonth[key] || 0) + Number(e.amount);
    });

    let highest = null;
    let lowest = null;
    expenses.forEach((e) => {
      if (!highest || Number(e.amount) > Number(highest.amount)) highest = e;
      if (!lowest || Number(e.amount) < Number(lowest.amount)) lowest = e;
    });

    let mostUsedCategory = null;
    let mostUsedCount = 0;
    const countByCategory = {};
    expenses.forEach((e) => {
      countByCategory[e.category] = (countByCategory[e.category] || 0) + 1;
      if (countByCategory[e.category] > mostUsedCount) {
        mostUsedCount = countByCategory[e.category];
        mostUsedCategory = e.category;
      }
    });

    const remaining = budget - thisMonth;
    const usagePercent = budget > 0 ? Math.min(200, (thisMonth / budget) * 100) : 0;

    return {
      total,
      thisMonth,
      categoriesCount: categoriesUsed.size,
      recent,
      byCategory,
      byMonth,
      highest,
      lowest,
      mostUsedCategory,
      remaining,
      usagePercent,
      isOverBudget: thisMonth > budget && budget > 0,
    };
  }, [expenses, budget]);

  const value = {
    expenses,
    budget,
    setBudget,
    addExpense,
    updateExpense,
    deleteExpense,
    stats,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used within an ExpenseProvider');
  return ctx;
}
