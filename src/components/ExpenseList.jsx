import { FaBoxOpen } from 'react-icons/fa';
import ExpenseCard from './ExpenseCard';

export default function ExpenseList({ expenses, onEdit, onDelete, emptyMessage }) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center bg-white rounded-xl2 shadow-soft py-16 px-6">
        <div className="w-14 h-14 rounded-full bg-teal/10 text-teal flex items-center justify-center mb-4">
          <FaBoxOpen className="text-2xl" />
        </div>
        <p className="font-display text-lg text-ink mb-1">Nothing recorded yet</p>
        <p className="text-slate text-sm max-w-xs">
          {emptyMessage || 'Add your first expense and it will show up here.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
