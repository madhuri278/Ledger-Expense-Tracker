import { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import Layout from '../components/Layout';
import BudgetCard from '../components/BudgetCard';
import { useExpenses } from '../hooks/useExpenses';

export default function Budget() {
  const { budget, setBudget, stats } = useExpenses();
  const [draft, setDraft] = useState(String(budget));
  const [saved, setSaved] = useState(false);

  function handleSave(e) {
    e.preventDefault();
    const value = Number(draft);
    if (value >= 0) {
      setBudget(value);
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    }
  }

  return (
    <Layout title="Budget" subtitle="Set a monthly limit and track how you're pacing">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl2 shadow-soft p-6">
            <h2 className="font-display text-lg text-ink mb-4">Set monthly budget</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-ink mb-1.5">
                  Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate font-mono">$</span>
                  <input
                    id="budget"
                    type="number"
                    min="0"
                    step="1"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    className="w-full pl-8 pr-4 py-2.5 rounded-lg border border-ink/10 bg-paper focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-teal text-white font-medium hover:bg-teal-dark transition-colors shadow-soft"
              >
                {saved ? <FaCheck /> : null}
                {saved ? 'Saved' : 'Save budget'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <BudgetCard
            budget={budget}
            spent={stats.thisMonth}
            remaining={stats.remaining}
            usagePercent={stats.usagePercent}
            isOverBudget={stats.isOverBudget}
          />
        </div>
      </div>
    </Layout>
  );
}
