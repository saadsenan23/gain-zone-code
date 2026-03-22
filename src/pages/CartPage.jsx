// src/pages/CartPage.jsx
import { Link } from 'react-router-dom';
import { HiShoppingBag, HiShieldCheck, HiTruck, HiArrowPath, HiArrowLeft } from 'react-icons/hi2';
import { RiWhatsappLine } from 'react-icons/ri';
import { useCart }     from '../context/CartContext';
import { useLang }     from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';
import { useCheckout } from '../context/CheckoutContext';
import { CartItem }    from '../components/cart/CartItem';

export function CartPage() {
  const { items, subtotal, count, clearCart } = useCart();
  const { t }           = useLang();
  const { formatPrice } = useCurrency();
  const { openCheckout } = useCheckout(); // ← triggers modal rendered in AppShell

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <HiShoppingBag className="w-12 h-12 text-slate-400" />
          </div>
          <div>
            <h1 className="section-title mb-2">{t('cartEmpty')}</h1>
            <p className="text-slate-500 dark:text-slate-400">{t('cartEmptySubtitle')}</p>
          </div>
          <Link to="/products" className="btn-primary">{t('continueShopping')}</Link>
        </div>
      </div>
    );
  }

  const total = subtotal; // No tax

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="section-title">{t('yourCart')}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {count} {count === 1 ? t('item') : t('items')}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors focus-visible:outline-none focus-visible:underline"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="card divide-y divide-slate-100 dark:divide-slate-800">
            {items.map(item => (
              <div key={item.id} className="p-5"><CartItem item={item} /></div>
            ))}
          </div>
          <div className="mt-4">
            <Link to="/products" className="btn-ghost text-brand-600 dark:text-brand-400 ps-0">
              <HiArrowLeft className="w-4 h-4" /> {t('continueShopping')}
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-6">
              ملخص الطلب
            </h2>

            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('subtotal')} ({count} {count === 1 ? t('item') : t('items')})</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-slate-900 dark:text-white pt-3 border-t border-slate-100 dark:border-slate-800">
                <span>{t('total')}</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Checkout button — calls context, modal renders in AppShell */}
            <button
              onClick={openCheckout}
              className="btn-primary w-full mb-3 py-3.5 text-base justify-center"
              style={{
                background:  'linear-gradient(135deg, #1d4ed8, #2563eb)',
                boxShadow:   '0 4px 20px rgba(37,99,235,0.4)',
              }}
            >
              <RiWhatsappLine className="w-5 h-5" />
              إتمام الطلب عبر واتساب
            </button>

            <Link to="/products" className="btn-ghost w-full text-sm justify-center">
              {t('continueShopping')}
            </Link>

            <div className="flex flex-wrap justify-center gap-4 mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
              <span className="flex items-center gap-1"><HiShieldCheck className="w-3.5 h-3.5" /> آمن 100%</span>
              <span className="flex items-center gap-1"><HiTruck className="w-3.5 h-3.5" /> توصيل سريع</span>
              <span className="flex items-center gap-1"><HiArrowPath className="w-3.5 h-3.5" /> ضمان الجودة</span>
            </div>
          </div>
        </div>
      </div>
      {/*
        CheckoutModal is intentionally NOT rendered here.
        It lives in AppShell (App.jsx), outside Layout's stacking context.
      */}
    </div>
  );
}
