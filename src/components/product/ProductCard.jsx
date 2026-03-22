// src/components/product/ProductCard.jsx
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { HiShoppingCart, HiCheck } from 'react-icons/hi2';
import { RiFlashlightFill } from 'react-icons/ri';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';
import { StarRating, Badge } from '../ui/Badge';
import { LazyImage } from '../skeleton/Skeletons';
import { useProductNav } from './ProductTransitionLoader';

const BADGE_VARIANTS = {
  'Best Seller':    'blue',
  'Fast Recovery':  'green',
  'High Energy':    'orange',
  'Lean Formula':   'purple',
  'Night Formula':  'default',
  'Vegan':          'green',
  'Most Researched':'blue',
};

export const ProductCard = memo(function ProductCard({ product }) {
  const { addToCart, openDrawer } = useCart();
  const { t, lang } = useLang();
  const { formatPrice } = useCurrency();
  const nav = useProductNav();
  const [adding, setAdding] = useState(false);
  const [added, setAdded]   = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const title       = lang === 'ar' && product.titleAr ? product.titleAr : product.title;
  const isOutOfStock = product.stock === 0;
  const productHref = `/products/${product.id}`;

  const handleAddToCart = useCallback(async (e) => {
    e.preventDefault();
    if (isOutOfStock || adding) return;
    setAdding(true);
    addToCart(product);
    openDrawer();
    await new Promise(r => setTimeout(r, 600));
    if (mountedRef.current) { setAdding(false); setAdded(true); }
    await new Promise(r => setTimeout(r, 1500));
    if (mountedRef.current) setAdded(false);
  }, [isOutOfStock, adding, addToCart, product, openDrawer]);

  const onLinkClick = useCallback((e) => {
    if (nav?.handleProductClick) nav.handleProductClick(e, productHref);
  }, [nav, productHref]);

  return (
    <article className="card group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-brand-200 dark:hover:border-brand-800/60">
      {/* Image — intercepts navigation for premium transition */}
      <a
        href={productHref}
        onClick={onLinkClick}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
      >
        <LazyImage
          src={product.image}
          alt={title}
          className="transition-transform duration-500 group-hover:scale-105"
          containerClassName="w-full h-full"
        />
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
          {product.badge && (
            <Badge variant={BADGE_VARIANTS[product.badge] || 'blue'}>
              <RiFlashlightFill className="w-2.5 h-2.5" />
              {product.badge}
            </Badge>
          )}
          {isOutOfStock && <Badge variant="red">Out of Stock</Badge>}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </a>

      <div className="flex flex-col flex-1 p-4 gap-2.5">
        <Badge variant="default" className="self-start capitalize text-[11px]">
          {t(`categories.${product.category}`) || product.category}
        </Badge>

        <a
          href={productHref}
          onClick={onLinkClick}
          className="font-semibold text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-2 leading-snug text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
        >
          {title}
        </a>

        {product.rating > 0 && <StarRating rating={product.rating} reviewCount={product.reviewCount} />}

        {product.servings && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{product.servings} {t('servings')}</p>
        )}

        <div className="flex items-center justify-between gap-2 mt-auto pt-2">
          <span className="font-display font-bold text-xl text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            aria-label={`${t('addToCart')}: ${title}`}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 active:scale-95
              ${added
                ? 'bg-green-600 text-white'
                : isOutOfStock
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-600 text-white hover:bg-brand-700'}`}
            style={{ boxShadow: (!isOutOfStock && !added) ? '0 4px 12px rgba(37,99,235,0.35)' : 'none' }}
          >
            {adding
              ? <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
              : added
                ? <HiCheck className="w-3.5 h-3.5" />
                : <HiShoppingCart className="w-3.5 h-3.5" />
            }
            {isOutOfStock ? t('outOfStock') : added ? 'Added!' : t('addToCart')}
          </button>
        </div>
      </div>
    </article>
  );
});
