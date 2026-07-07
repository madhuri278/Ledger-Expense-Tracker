import { useState } from 'react';
import { FaWallet, FaCalendarDay, FaPiggyBank, FaTags } from 'react-icons/fa';
import Layout from '../components/Layout';
import SummaryCard from '../components/SummaryCard';
import BudgetCard from '../components/BudgetCard';
import ExpenseList from '../components/ExpenseList';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../hooks/useExpenses';
import { formatCurrency } from '../utils/formatters';

export default function Dashboard() {
  const { stats, budget, deleteExpense, updateExpense } = useExpenses();
  const [editing, setEditing] = useState(null);

  return (
    <Layout title="Dashboard" subtitle="Your spending, at a glance">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard
          label="Total expenses"
          value={formatCurrency(stats.total)}
          icon={FaWallet}
          accent="teal"
        />
        <SummaryCard
          label="This month"
          value={formatCurrency(stats.thisMonth)}
          icon={FaCalendarDay}
          accent="gold"
        />
        <SummaryCard
          label="Remaining budget"
          value={formatCurrency(stats.remaining)}
          icon={FaPiggyBank}
          accent={stats.remaining < 0 ? 'coral' : 'teal'}
          hint={`of ${formatCurrency(budget)} budgeted`}
        />
        <SummaryCard
          label="Categories used"
          value={stats.categoriesCount}
          icon={FaTags}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <BudgetCard
            budget={budget}
            spent={stats.thisMonth}
            remaining={stats.remaining}
            usagePercent={stats.usagePercent}
            isOverBudget={stats.isOverBudget}
          />
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg text-ink">Recent expenses</h2>
          </div>
          <ExpenseList
            expenses={stats.recent}
            onEdit={setEditing}
            onDelete={deleteExpense}
            emptyMessage="Your five most recent expenses will appear here."
          />
        </div>
      </div>

      {editing && (
        <ExpenseForm
          initial={editing}
          onClose={() => setEditing(null)}
          onSubmit={(data) => {
            updateExpense(editing.id, data);
            setEditing(null);
          }}
        />
      )}
    </Layout>
  );
}
