import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { CATEGORY_NAMES } from '../data/categories';
import { todayISO } from '../utils/formatters';

const emptyForm = { title: '', amount: '', category: CATEGORY_NAMES[0], date: todayISO() };

export default function ExpenseForm({ initial, onSubmit, onClose }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initial || emptyForm);
  }, [initial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.title.trim()) next.title = 'Give this expense a title.';
    if (!form.amount || Number(form.amount) <= 0) next.amount = 'Enter an amount greater than 0.';
    if (!form.date) next.date = 'Pick a date.';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit({ ...form, amount: Number(form.amount) });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/50 backdrop-blur-sm px-0 sm:px-4">
      <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-xl2 shadow-lift p-6 animate-fadeIn">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl text-ink">
            {initial ? 'Edit expense' : 'Add expense'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-lg text-slate hover:bg-ink/5 hover:text-ink transition-colors"
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Coffee with friends"
              className="w-full px-3.5 py-2.5 rounded-lg border border-ink/10 bg-paper focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal"
            />
            {errors.title && <p className="text-coral text-xs mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="amount">
                Amount
              </label>
              <input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                min="0"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full px-3.5 py-2.5 rounded-lg border border-ink/10 bg-paper focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal font-mono"
              />
              {errors.amount && <p className="text-coral text-xs mt-1">{errors.amount}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="date">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-lg border border-ink/10 bg-paper focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal"
              />
              {errors.date && <p className="text-coral text-xs mt-1">{errors.date}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-lg border border-ink/10 bg-paper focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              {CATEGORY_NAMES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-ink/10 text-ink font-medium hover:bg-ink/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-teal text-white font-medium hover:bg-teal-dark transition-colors shadow-soft"
            >
              {initial ? 'Save changes' : 'Add expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
