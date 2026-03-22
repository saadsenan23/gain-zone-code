// src/components/product/ProductGrid.jsx
import { memo } from 'react';
import { useLang } from '../../context/LanguageContext';
import { ProductCard } from './ProductCard';
import { ProductGridSkeleton } from '../skeleton/Skeletons';

export const ProductGrid = memo(function ProductGrid({ products, loading = false }) {
  const { t } = useLang();

  if (loading) return <ProductGridSkeleton count={8} />;

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
        <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{t('noProducts')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((product, i) => (
        <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
});
