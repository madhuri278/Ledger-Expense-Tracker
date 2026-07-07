import { NavLink } from 'react-router-dom';
import { FaChartPie, FaListUl, FaWallet, FaChartBar, FaBookOpen } from 'react-icons/fa';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: FaChartPie, end: true },
  { to: '/expenses', label: 'Expenses', icon: FaListUl },
  { to: '/analytics', label: 'Analytics', icon: FaChartBar },
  { to: '/budget', label: 'Budget', icon: FaWallet },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-ink/40 z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-ink text-paper z-40
          flex flex-col transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/10">
          <FaBookOpen className="text-gold text-xl" />
          <span className="font-display text-xl tracking-tight">Ledger</span>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium
                 transition-colors duration-200
                 ${isActive
                   ? 'bg-teal text-white shadow-soft'
                   : 'text-paper/70 hover:bg-white/5 hover:text-paper'}`
              }
            >
              <Icon className="text-base shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="px-6 py-5 border-t border-white/10 text-xs text-paper/40 font-mono">
          v1.0 · local-only ledger
        </div>
      </aside>
    </>
  );
}
