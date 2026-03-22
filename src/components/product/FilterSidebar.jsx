// src/components/product/FilterSidebar.jsx
import { memo } from 'react';
import { GiMuscleUp } from 'react-icons/gi';
import { MdScience } from 'react-icons/md';
import { RiMedicineBottleFill, RiLayoutGridFill } from 'react-icons/ri';
import { HiChevronDown } from 'react-icons/hi2';
import { useLang } from '../../context/LanguageContext';

/**
 * Simplified filter: only All, Protein, Creatine, Vitamins
 * Displayed as icon-tabs on desktop, collapsible on mobile.
 * Sort remains as-is in the sidebar card.
 */

const FILTER_CATEGORIES = [
  {
    key: 'all',
    icon: <RiLayoutGridFill className="w-5 h-5" />,
    color: 'from-slate-500 to-slate-600',
    activeColor: 'bg-brand-600 text-white shadow-md shadow-brand-600/30',
    idleColor: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-brand-300 dark:hover:border-brand-700 hover:text-brand-600 dark:hover:text-brand-400',
  },
  {
    key: 'protein',
    icon: <GiMuscleUp className="w-5 h-5" />,
    color: 'from-blue-500 to-blue-700',
    activeColor: 'bg-blue-600 text-white shadow-md shadow-blue-600/30',
    idleColor: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-600 dark:hover:text-blue-400',
  },
  {
    key: 'creatine',
    icon: <MdScience className="w-5 h-5" />,
    color: 'from-purple-500 to-purple-700',
    activeColor: 'bg-purple-600 text-white shadow-md shadow-purple-600/30',
    idleColor: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400',
  },
  {
    key: 'vitamins',
    icon: <RiMedicineBottleFill className="w-5 h-5" />,
    color: 'from-amber-400 to-orange-500',
    activeColor: 'bg-amber-500 text-white shadow-md shadow-amber-500/30',
    idleColor: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-600 hover:text-amber-600 dark:hover:text-amber-400',
  },
];

const SORTS = ['default', 'priceLow', 'priceHigh', 'newest'];

export const FilterSidebar = memo(function FilterSidebar({ category, setCategory, sort, setSort, total }) {
  const { t } = useLang();

  return (
    <aside className="w-full lg:w-56 shrink-0">
      {/* ── Category filter tabs ── */}
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3 px-1">
          {t('filterBy')}
        </p>
        <div className="flex flex-col gap-2">
          {FILTER_CATEGORIES.map(cat => {
            const isActive = category === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                aria-pressed={isActive}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold
                  transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                  ${isActive ? cat.activeColor : cat.idleColor}`}
              >
                <span className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}>
                  {cat.icon}
                </span>
                {t(`categories.${cat.key}`)}
                {isActive && (
                  <span className="ms-auto text-[10px] font-bold opacity-80">{total}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Sort ── */}
      <div className="card p-4 sticky top-20">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('sortBy')}
          </p>
          <HiChevronDown className="w-4 h-4 text-slate-400" />
        </div>
        <div className="flex flex-col gap-1">
          {SORTS.map(s => (
            <button key={s} onClick={() => setSort(s)} aria-pressed={sort === s}
              className={`w-full text-start px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                ${sort === s
                  ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              {t(`sortOptions.${s}`)}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
});
