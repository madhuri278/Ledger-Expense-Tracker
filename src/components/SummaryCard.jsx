export default function SummaryCard({ label, value, icon: Icon, accent = 'teal', hint }) {
  const accentMap = {
    teal: 'bg-teal/10 text-teal',
    gold: 'bg-gold/15 text-gold',
    coral: 'bg-coral/10 text-coral',
    slate: 'bg-slate/10 text-slate',
  };

  return (
    <div className="bg-white rounded-xl2 shadow-soft hover:shadow-card transition-shadow duration-300 p-5 flex items-start gap-4">
      <div className={`shrink-0 w-11 h-11 rounded-lg flex items-center justify-center ${accentMap[accent]}`}>
        {Icon && <Icon className="text-lg" />}
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-slate font-medium">{label}</p>
        <p className="font-mono tabular-figure text-2xl text-ink mt-1 truncate">{value}</p>
        {hint && <p className="text-xs text-slate-light mt-1">{hint}</p>}
      </div>
    </div>
  );
}
