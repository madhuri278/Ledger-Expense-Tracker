import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { CATEGORIES, getCategoryMeta } from '../data/categories';
import { monthLabel } from '../utils/formatters';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export function CategoryPieChart({ byCategory }) {
  const entries = Object.entries(byCategory).filter(([, v]) => v > 0);

  if (entries.length === 0) {
    return <EmptyChartState message="Add expenses to see your category breakdown." />;
  }

  const data = {
    labels: entries.map(([name]) => name),
    datasets: [
      {
        data: entries.map(([, value]) => value),
        backgroundColor: entries.map(([name]) => getCategoryMeta(name).color),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#1B2430',
          font: { family: 'Inter', size: 12 },
          padding: 14,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: $${ctx.raw.toFixed(2)}`,
        },
      },
    },
  };

  return (
    <div className="h-72">
      <Pie data={data} options={options} />
    </div>
  );
}

export function MonthlyBarChart({ byMonth }) {
  const keys = Object.keys(byMonth).sort();

  if (keys.length === 0) {
    return <EmptyChartState message="Add expenses to see monthly trends." />;
  }

  const data = {
    labels: keys.map(monthLabel),
    datasets: [
      {
        label: 'Total spent',
        data: keys.map((k) => byMonth[k]),
        backgroundColor: '#0F6B66',
        borderRadius: 6,
        maxBarThickness: 42,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` $${ctx.raw.toFixed(2)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#5B6472', font: { family: 'Inter', size: 12 } },
      },
      y: {
        grid: { color: 'rgba(27,36,48,0.06)' },
        ticks: {
          color: '#5B6472',
          font: { family: 'IBM Plex Mono', size: 11 },
          callback: (v) => `$${v}`,
        },
      },
    },
  };

  return (
    <div className="h-72">
      <Bar data={data} options={options} />
    </div>
  );
}

function EmptyChartState({ message }) {
  return (
    <div className="h-72 flex items-center justify-center text-center text-slate text-sm px-6">
      {message}
    </div>
  );
}
