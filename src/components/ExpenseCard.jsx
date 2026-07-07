import { FaPen, FaTrash } from 'react-icons/fa';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getCategoryMeta } from '../data/categories';

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  const meta = getCategoryMeta(expense.category);
  const Icon = meta.icon;

  return (
    <div className="group flex items-center gap-4 bg-white rounded-xl2 shadow-soft hover:shadow-card transition-all duration-200 p-4">
      <div
        className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${meta.color}1A`, color: meta.color }}
      >
        <Icon />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-medium text-ink truncate">{expense.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full border-l-2"
            style={{ backgroundColor: `${meta.color}14`, color: meta.color, borderColor: meta.color }}
          >
            {expense.category}
          </span>
          <span className="text-xs text-slate-light">{formatDate(expense.date)}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="font-mono tabular-figure text-ink font-medium">
          {formatCurrency(expense.amount)}
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 sm:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(expense)}
            className="p-2 rounded-lg text-slate hover:bg-teal/10 hover:text-teal transition-colors"
            aria-label={`Edit ${expense.title}`}
          >
            <FaPen className="text-sm" />
          </button>
          <button
            onClick={() => onDelete(expense.id)}
            className="p-2 rounded-lg text-slate hover:bg-coral/10 hover:text-coral transition-colors"
            aria-label={`Delete ${expense.title}`}
          >
            <FaTrash className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}
