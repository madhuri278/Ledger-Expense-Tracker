import { FaSearch } from 'react-icons/fa';
import { CATEGORY_NAMES } from '../data/categories';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'highest', label: 'Highest amount' },
  { value: 'lowest', label: 'Lowest amount' },
];

export default function SearchBar({ search, onSearchChange, category, onCategoryChange, sort, onSortChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      <div className="relative flex-1">
        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-light text-sm" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search expenses by title..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-ink/10 bg-white focus:bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal text-sm"
        />
      </div>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3.5 py-2.5 rounded-lg border border-ink/10 bg-white outline-none focus-visible:ring-2 focus-visible:ring-teal text-sm"
      >
        <option value="all">All categories</option>
        {CATEGORY_NAMES.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3.5 py-2.5 rounded-lg border border-ink/10 bg-white outline-none focus-visible:ring-2 focus-visible:ring-teal text-sm"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
