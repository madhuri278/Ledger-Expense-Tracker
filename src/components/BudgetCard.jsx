import { FaExclamationTriangle } from 'react-icons/fa';
import { formatCurrency } from '../utils/formatters';

export default function BudgetCard({ budget, spent, remaining, usagePercent, isOverBudget }) {
  const barPercent = Math.min(100, usagePercent);
  const barColor = isOverBudget ? 'bg-coral' : usagePercent > 80 ? 'bg-gold' : 'bg-teal';

  return (
    <div className="bg-white rounded-xl2 shadow-soft p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-lg text-ink">Monthly budget</h3>
        <span className="font-mono tabular-figure text-sm text-slate">
          {usagePercent.toFixed(0)}% used
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate">Budget</p>
          <p className="font-mono tabular-figure text-lg text-ink mt-1">{formatCurrency(budget)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-slate">Spent</p>
          <p className="font-mono tabular-figure text-lg text-ink mt-1">{formatCurrency(spent)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-slate">Remaining</p>
          <p className={`font-mono tabular-figure text-lg mt-1 ${remaining < 0 ? 'text-coral' : 'text-teal'}`}>
            {formatCurrency(remaining)}
          </p>
        </div>
      </div>

      <div className="w-full h-3 bg-ink/5 rounded-full overflow-hidden relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
          style={{ width: `${barPercent}%` }}
        />
      </div>

      {isOverBudget && (
        <div className="mt-4 flex items-center gap-2.5 bg-coral/10 text-coral text-sm rounded-lg px-3.5 py-2.5">
          <FaExclamationTriangle className="shrink-0" />
          <span>You've gone over budget this month by {formatCurrency(Math.abs(remaining))}.</span>
        </div>
      )}
    </div>
  );
}
