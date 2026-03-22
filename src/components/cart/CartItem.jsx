// src/components/cart/CartItem.jsx
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { HiTrash, HiPlus, HiMinus } from 'react-icons/hi2';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';

export const CartItem = memo(function CartItem({ item }) {
  const { removeItem, updateQty } = useCart();
  const { lang } = useLang();
  const { formatPrice } = useCurrency();
  const title = lang === 'ar' && item.titleAr ? item.titleAr : item.title;

  return (
    <li className="flex gap-3 group">
      <Link to={`/products/${item.id}`}
        className="shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
        <img src={item.image} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item.id}`}
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-brand-600 dark:hover:text-brand-400 transition-colors truncate">
          {title}
        </Link>
        <p className="text-sm font-bold text-brand-600 dark:text-brand-400 mt-0.5">{formatPrice(item.price)}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button onClick={() => updateQty(item.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none"
              aria-label="Decrease">
              <HiMinus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-slate-900 dark:text-white select-none">{item.quantity}</span>
            <button onClick={() => updateQty(item.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none"
              aria-label="Increase">
              <HiPlus className="w-3 h-3" />
            </button>
          </div>
          <button onClick={() => removeItem(item.id)}
            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors focus-visible:outline-none"
            aria-label={`Remove ${title}`}>
            <HiTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="shrink-0 text-sm font-bold text-slate-900 dark:text-white">
        {formatPrice(item.price * item.quantity)}
      </div>
    </li>
  );
});
