import { FaArrowUp, FaArrowDown, FaTrophy } from 'react-icons/fa';
import Layout from '../components/Layout';
import { CategoryPieChart, MonthlyBarChart } from '../components/Charts';
import { useExpenses } from '../hooks/useExpenses';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function Analytics() {
  const { stats } = useExpenses();

  return (
    <Layout title="Analytics" subtitle="Patterns behind your spending">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MiniStat
          label="Total expenses"
          value={formatCurrency(stats.total)}
        />
        <MiniStat
          label="Highest expense"
          value={stats.highest ? formatCurrency(stats.highest.amount) : '—'}
          sub={stats.highest ? `${stats.highest.title} · ${formatDate(stats.highest.date)}` : 'No data yet'}
          icon={FaArrowUp}
          accent="coral"
        />
        <MiniStat
          label="Lowest expense"
          value={stats.lowest ? formatCurrency(stats.lowest.amount) : '—'}
          sub={stats.lowest ? `${stats.lowest.title} · ${formatDate(stats.lowest.date)}` : 'No data yet'}
          icon={FaArrowDown}
          accent="teal"
        />
        <MiniStat
          label="Most used category"
          value={stats.mostUsedCategory || '—'}
          icon={FaTrophy}
          accent="gold"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl2 shadow-soft p-6">
          <h2 className="font-display text-lg text-ink mb-4">Expenses by category</h2>
          <CategoryPieChart byCategory={stats.byCategory} />
        </div>
        <div className="bg-white rounded-xl2 shadow-soft p-6">
          <h2 className="font-display text-lg text-ink mb-4">Monthly expenses</h2>
          <MonthlyBarChart byMonth={stats.byMonth} />
        </div>
      </div>
    </Layout>
  );
}

function MiniStat({ label, value, sub, icon: Icon, accent = 'slate' }) {
  const accentMap = {
    teal: 'text-teal',
    gold: 'text-gold',
    coral: 'text-coral',
    slate: 'text-slate',
  };

  return (
    <div className="bg-white rounded-xl2 shadow-soft p-5">
      <div className="flex items-center gap-2 mb-1">
        {Icon && <Icon className={`text-sm ${accentMap[accent]}`} />}
        <p className="text-xs uppercase tracking-wider text-slate font-medium">{label}</p>
      </div>
      <p className="font-mono tabular-figure text-xl text-ink truncate">{value}</p>
      {sub && <p className="text-xs text-slate-light mt-1 truncate">{sub}</p>}
    </div>
  );
}
