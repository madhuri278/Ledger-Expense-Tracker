import { FaBars } from 'react-icons/fa';

export default function Navbar({ title, subtitle, onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur-sm border-b border-ink/5">
      <div className="flex items-center justify-between px-5 md:px-8 py-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 -ml-2 rounded-lg text-ink/70 hover:bg-ink/5 transition-colors"
            aria-label="Open menu"
          >
            <FaBars />
          </button>
          <div>
            <h1 className="font-display text-2xl md:text-3xl text-ink leading-tight">{title}</h1>
            {subtitle && <p className="text-slate text-sm mt-0.5">{subtitle}</p>}
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-xs text-slate uppercase tracking-wider">Today</span>
          <span className="font-mono text-sm text-ink">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </header>
  );
}
