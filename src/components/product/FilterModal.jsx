// src/components/product/FilterModal.jsx
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiXMark, HiFunnel, HiCheck, HiArrowsUpDown } from 'react-icons/hi2';
import { GiMuscleUp } from 'react-icons/gi';
import { MdScience } from 'react-icons/md';
import { RiMedicineBottleFill, RiLayoutGridFill } from 'react-icons/ri';
import { useLang } from '../../context/LanguageContext';

const FILTER_CATEGORIES = [
  { key: 'all',      icon: <RiLayoutGridFill className="w-4 h-4" />,     label: 'All Products' },
  { key: 'protein',  icon: <GiMuscleUp className="w-4 h-4" />,           label: 'Protein' },
  { key: 'creatine', icon: <MdScience className="w-4 h-4" />,            label: 'Creatine' },
  { key: 'vitamins', icon: <RiMedicineBottleFill className="w-4 h-4" />, label: 'Vitamins' },
];

const BRANDS = [
  'Optimum Nutrition', 'Myprotein', 'BSN', 'MuscleTech',
  'Dymatize', 'Cellucor', 'Universal Nutrition', 'Scitec',
];

const SORTS = [
  { key: 'default',   label: 'Default' },
  { key: 'priceLow',  label: 'Price: Low to High' },
  { key: 'priceHigh', label: 'Price: High to Low' },
  { key: 'newest',    label: 'Newest First' },
];

export const FilterModal = memo(function FilterModal({
  open,
  onClose,
  category,
  setCategory,
  sort,
  setSort,
  total,
}) {
  const { t } = useLang();

  const [draftCategory, setDraftCategory] = useState(category);
  const [draftSort,     setDraftSort]     = useState(sort);
  const [draftBrands,   setDraftBrands]   = useState([]);

  const overlayRef = useRef(null);

  // Sync draft when modal opens
  useEffect(() => {
    if (open) {
      setDraftCategory(category);
      setDraftSort(sort);
    }
  }, [open, category, sort]);

  // Lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  // Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const toggleBrand = useCallback((brand) => {
    setDraftBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  }, []);

  const handleApply = useCallback(() => {
    setCategory(draftCategory);
    setSort(draftSort);
    onClose();
  }, [draftCategory, draftSort, setCategory, setSort, onClose]);

  const handleReset = useCallback(() => {
    setDraftCategory('all');
    setDraftSort('default');
    setDraftBrands([]);
  }, []);

  const activeCount =
    (draftCategory !== 'all' ? 1 : 0) +
    (draftSort !== 'default' ? 1 : 0) +
    draftBrands.length;

  // Removed from DOM entirely when closed
  if (!open) return null;

  // createPortal renders the modal directly on document.body.
  // This bypasses the Layout's `relative` div and ANY other ancestor
  // stacking context, guaranteeing fixed positioning is relative to
  // the viewport on all screen sizes — the root cause of the centering
  // and mobile visibility issues.
  return createPortal(
    <>
      <style>{`
        @keyframes gz-in {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0px); }
        }
      `}</style>

      {/* Backdrop — inline styles guarantee fixed+centered regardless of any parent CSS */}
      <div
        ref={overlayRef}
        onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      >
        {/* Modal card */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '520px',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
            animation: 'gz-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both',
          }}
          className="bg-white dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-600/10 dark:bg-brand-500/20 flex items-center justify-center">
                <HiFunnel className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              </div>
              <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                {t('filterBy')}
              </h2>
              {activeCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-bold">
                  {activeCount}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="btn-ghost p-2 rounded-xl"
              aria-label="Close filters"
            >
              <HiXMark className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable body */}
          <div
            style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}
            className="space-y-7"
          >
            {/* Categories */}
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                {t('filterBy')}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {FILTER_CATEGORIES.map(cat => {
                  const isActive = draftCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setDraftCategory(cat.key)}
                      aria-pressed={isActive}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-semibold
                        border-2 transition-all duration-150
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                        ${isActive
                          ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-brand-300 dark:hover:border-brand-700'
                        }`}
                    >
                      <span className={isActive ? 'text-brand-600 dark:text-brand-400' : ''}>
                        {cat.icon}
                      </span>
                      {t(`categories.${cat.key}`)}
                      {isActive && <HiCheck className="w-3.5 h-3.5 ms-auto text-brand-600" />}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Sort */}
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-2">
                <HiArrowsUpDown className="w-3.5 h-3.5" />
                {t('sortBy')}
              </h3>
              <div className="flex flex-col gap-1.5">
                {SORTS.map(s => (
                  <button
                    key={s.key}
                    onClick={() => setDraftSort(s.key)}
                    aria-pressed={draftSort === s.key}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium
                      border-2 transition-all duration-150
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                      ${draftSort === s.key
                        ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                  >
                    {t(`sortOptions.${s.key}`)}
                    {draftSort === s.key && <HiCheck className="w-4 h-4 text-brand-600" />}
                  </button>
                ))}
              </div>
            </section>

            {/* Brands */}
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                Brands
              </h3>
              <div className="flex flex-wrap gap-2">
                {BRANDS.map(brand => {
                  const isActive = draftBrands.includes(brand);
                  return (
                    <button
                      key={brand}
                      onClick={() => toggleBrand(brand)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                        ${isActive
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-400 dark:hover:border-brand-600 hover:text-brand-600 dark:hover:text-brand-400'
                        }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 px-6 py-5 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleReset}
              className="btn-secondary flex-1"
              disabled={activeCount === 0}
            >
              Reset{activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
            <button onClick={handleApply} className="btn-primary flex-1 justify-center">
              <HiCheck className="w-4 h-4" />
              Apply · {total} products
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
});