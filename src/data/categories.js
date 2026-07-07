import {
  FaUtensils,
  FaPlane,
  FaShoppingBag,
  FaFileInvoiceDollar,
  FaFilm,
  FaGraduationCap,
  FaEllipsisH,
} from 'react-icons/fa';

// Each category carries its own icon + accent color so charts and
// tags stay visually consistent throughout the app.
export const CATEGORIES = [
  { name: 'Food', icon: FaUtensils, color: '#C9962C' },
  { name: 'Travel', icon: FaPlane, color: '#0F6B66' },
  { name: 'Shopping', icon: FaShoppingBag, color: '#E0575B' },
  { name: 'Bills', icon: FaFileInvoiceDollar, color: '#5B6472' },
  { name: 'Entertainment', icon: FaFilm, color: '#12857E' },
  { name: 'Education', icon: FaGraduationCap, color: '#E0B24F' },
  { name: 'Other', icon: FaEllipsisH, color: '#8A93A0' },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

export function getCategoryMeta(name) {
  return CATEGORIES.find((c) => c.name === name) || CATEGORIES[CATEGORIES.length - 1];
}
