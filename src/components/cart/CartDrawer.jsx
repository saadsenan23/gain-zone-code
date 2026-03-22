// src/components/cart/CartDrawer.jsx
import { memo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiXMark, HiShoppingBag, HiArrowRight } from 'react-icons/hi2';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';
import { CartItem } from './CartItem';

export const CartDrawer = memo(function CartDrawer() {
  const { items, drawerOpen, closeDrawer, subtotal, count } = useCart();
  const { t, isRTL } = useLang();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      const handler = (e) => { if (e.key === 'Escape') closeDrawer(); };
      document.addEventListener('keydown', handler);
      return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', handler); };
    } else {
      document.body.style.overflow = '';
    }
  }, [drawerOpen, closeDrawer]);

  return (
    <>
      <div onClick={closeDrawer} aria-hidden="true"
        className={`fixed inset-0 z-[50] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />
      <aside role="dialog" aria-modal="true" aria-label={t('yourCart')}
        className={`fixed top-0 z-[55] h-full w-full max-w-sm flex flex-col
          bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isRTL ? 'left-0' : 'right-0'}
          ${drawerOpen ? 'translate-x-0' : isRTL ? '-translate-x-full' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <HiShoppingBag className="w-5 h-5 text-brand-600" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">{t('yourCart')}</h2>
            {count > 0 && (
              <span className="flex items-center justify-center min-w-[22px] h-[22px] px-1 rounded-full bg-brand-600 text-white text-xs font-bold">{count}</span>
            )}
          </div>
          <button onClick={closeDrawer} className="btn-ghost p-2" aria-label="Close cart">
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
              <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <HiShoppingBag className="w-10 h-10 text-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{t('cartEmpty')}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('cartEmptySubtitle')}</p>
              </div>
              <button onClick={closeDrawer} className="btn-secondary">{t('continueShopping')}</button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4" role="list">
              {items.map(item => <CartItem key={item.id} item={item} />)}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-100 dark:border-slate-800 px-5 py-5 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('subtotal')}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>{t('total')}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
            <Link to="/cart" onClick={closeDrawer} className="btn-primary w-full justify-between">
              <span>{t('checkout')} — {formatPrice(subtotal)}</span>
              <HiArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={closeDrawer} className="btn-ghost w-full text-sm">{t('continueShopping')}</button>
          </div>
        )}
      </aside>
    </>
  );
});
