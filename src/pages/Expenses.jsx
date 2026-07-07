import { useState, useMemo } from 'react';
import { FaPlus } from 'react-icons/fa';
import Layout from '../components/Layout';
import SearchBar from '../components/SearchBar';
import ExpenseList from '../components/ExpenseList';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../hooks/useExpenses';

export default function Expenses() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenses();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    let result = expenses.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== 'all') {
      result = result.filter((e) => e.category === category);
    }

    result = [...result].sort((a, b) => {
      switch (sort) {
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'highest':
          return Number(b.amount) - Number(a.amount);
        case 'lowest':
          return Number(a.amount) - Number(b.amount);
        case 'newest':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return result;
  }, [expenses, search, category, sort]);

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(expense) {
    setEditing(expense);
    setFormOpen(true);
  }

  function handleSubmit(data) {
    if (editing) {
      updateExpense(editing.id, data);
    } else {
      addExpense(data);
    }
    setFormOpen(false);
    setEditing(null);
  }

  return (
    <Layout title="Expenses" subtitle={`${expenses.length} total entries`}>
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex-1" />
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal text-white font-medium hover:bg-teal-dark transition-colors shadow-soft shrink-0"
        >
          <FaPlus className="text-sm" />
          <span>Add expense</span>
        </button>
      </div>

      <SearchBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
      />

      <ExpenseList
        expenses={filtered}
        onEdit={openEdit}
        onDelete={deleteExpense}
        emptyMessage={
          expenses.length === 0
            ? 'Add your first expense to start building your ledger.'
            : 'No expenses match your search or filters.'
        }
      />

      {formOpen && (
        <ExpenseForm
          initial={editing}
          onClose={() => { setFormOpen(false); setEditing(null); }}
          onSubmit={handleSubmit}
        />
      )}
    </Layout>
  );
}
