// src/pages/ProductsPage.jsx
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiEllipsisVertical, HiMagnifyingGlass } from 'react-icons/hi2';
import { useProducts }         from '../context/ProductsContext';
import { useLang }             from '../context/LanguageContext';
import { useCurrency }         from '../context/CurrencyContext';
import { useFilteredProducts } from '../hooks/useFilteredProducts';
import { useDebounce }         from '../hooks/useDebounce';
import { ProductGrid }         from '../components/product/ProductGrid';
import { FilterSidebar }       from '../components/product/FilterSidebar';
import { FilterModal }         from '../components/product/FilterModal';
import { Input }               from '../components/ui/Input';

export function ProductsPage() {
  const { products }            = useProducts();
  const { t }                   = useLang();
  const { currency, toggle: toggleCurrency } = useCurrency();
  const [searchParams, setSearchParams] = useSearchParams();

  const [category,   setCategory]   = useState(searchParams.get('category') || 'all');
  const [sort,       setSort]       = useState('default');
  const [search,     setSearch]     = useState(searchParams.get('q') || '');
  const [filterOpen, setFilterOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setSearch(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  const filtered = useFilteredProducts(products, { category, search: debouncedSearch, sort });

  const handleCategoryChange = useCallback((cat) => {
    setCategory(cat);
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      if (cat === 'all') p.delete('category'); else p.set('category', cat);
      return p;
    }, { replace: true });
  }, [setSearchParams]);

  const activeFilters = (category !== 'all' ? 1 : 0) + (sort !== 'default' ? 1 : 0);

  return (
    <>
      {/*
        FilterModal is rendered here — OUTSIDE the max-w-7xl wrapper.
        A fixed element inside a transformed/overflow parent loses its
        viewport-relative positioning. Placing it at the fragment root
        ensures it always covers the full screen and centers correctly
        on both mobile and desktop.
      */}
      <FilterModal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        category={category}
        setCategory={handleCategoryChange}
        sort={sort}
        setSort={setSort}
        total={filtered.length}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title mb-1">{t('allProducts')}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {filtered.length} products available
          </p>
        </div>

        {/* Toolbar: Search + Filter + Currency */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <div className="flex-1 min-w-[200px] max-w-md">
            <Input
              type="search" value={search} onChange={e => setSearch(e.target.value)}
              placeholder={t('search')} aria-label={t('search')}
              icon={<HiMagnifyingGlass className="w-4 h-4" />}
            />
          </div>

          {/* Filter button — three-dots vertical icon */}
          <button
            onClick={() => setFilterOpen(true)}
            aria-label="Open filters"
            title={t('filterBy')}
            className={`relative flex items-center justify-center w-11 h-11 rounded-xl border-2
              transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
              hover:scale-105 active:scale-95
              ${activeFilters > 0
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-brand-400 dark:hover:border-brand-600 hover:text-brand-600 dark:hover:text-brand-400'
              }`}
          >
            <HiEllipsisVertical className="w-5 h-5" />
            {/* Active filter count badge */}
            {activeFilters > 0 && (
              <span className="absolute -top-1.5 -end-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-brand-600 text-white text-[9px] font-bold leading-none">
                {activeFilters}
              </span>
            )}
          </button>

          {/* Currency toggle */}
          <button
            onClick={toggleCurrency}
            aria-label={`Switch currency — currently ${currency}`}
            title={currency === 'USD' ? 'Switch to Syrian Pound (SYP)' : 'Switch to US Dollar (USD)'}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-bold
              transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
              ${currency === 'SYP'
                ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'}`}
          >
            <span className="text-base leading-none">{currency === 'USD' ? '$' : 'ل.س'}</span>
            <span>{currency}</span>
          </button>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              category={category} setCategory={handleCategoryChange}
              sort={sort} setSort={setSort}
              total={filtered.length}
            />
          </div>

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </>
  );
}