// src/components/layout/MobileSidebar.jsx
import { memo, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  HiXMark, HiHome, HiShoppingBag, HiShoppingCart,
  HiChevronRight,
} from 'react-icons/hi2';
import { GiMuscleUp } from 'react-icons/gi';
import { MdScience } from 'react-icons/md';
import { RiMedicineBottleFill, RiFlashlightFill } from 'react-icons/ri';
import { useLang } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { to: '/',         labelKey: 'home',     icon: <HiHome className="w-5 h-5" /> },
  { to: '/products', labelKey: 'products', icon: <HiShoppingBag className="w-5 h-5" /> },
  { to: '/cart',     labelKey: 'cart',     icon: <HiShoppingCart className="w-5 h-5" /> },
];

const CATEGORIES = [
  { key: 'protein',  icon: <GiMuscleUp className="w-4 h-4" /> },
  { key: 'creatine', icon: <MdScience className="w-4 h-4" /> },
  { key: 'vitamins', icon: <RiMedicineBottleFill className="w-4 h-4" /> },
];

export const MobileSidebar = memo(function MobileSidebar({ open, onClose }) {
  const { t, isRTL } = useLang();
  const { count, openDrawer } = useCart();

  // Lock scroll + Escape key
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const handler = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', handler);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handler);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [open, onClose]);

  const handleCartClick = () => {
    onClose();
    openDrawer();
  };

  return (
    <>
      {/* ── Backdrop ──
          z-[60] sits above navbar (z-40) and cart drawer (z-[55]).
          Previously z-40 was below the navbar so the search bar
          remained interactive and visible through the blur.
      ── */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* ── Drawer panel — z-[70] keeps it above the backdrop ── */}
      <aside
        role="navigation"
        aria-label="Mobile navigation"
        className={`fixed top-0 z-[70] h-full w-72 flex flex-col
          bg-white dark:bg-slate-900 shadow-2xl
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isRTL ? 'right-0' : 'left-0'}
          ${open
            ? 'translate-x-0'
            : isRTL ? 'translate-x-full' : '-translate-x-full'
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
          >
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <RiFlashlightFill className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-black text-slate-900 dark:text-white tracking-wide text-lg">
              GAIN<span className="text-brand-600"> ZONE</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            className="btn-ghost p-2"
            aria-label="Close menu"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto py-4 px-3">

          {/* ── Main navigation ── */}
          <div className="mb-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 px-3 mb-2">
              {t('sidebarNav')}
            </p>
            <nav className="flex flex-col gap-0.5">
              {NAV_LINKS.map(({ to, labelKey, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                     ${isActive
                       ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                       : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                     }`}
                >
                  <span className="shrink-0">{icon}</span>
                  {t(labelKey)}
                  <HiChevronRight className="w-4 h-4 ms-auto opacity-40" />
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-100 dark:bg-slate-800 mx-3 mb-6" />

          {/* ── Categories ── */}
          <div className="mb-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 px-3 mb-2">
              {t('sidebarCategories')}
            </p>
            <div className="flex flex-col gap-0.5">
              {CATEGORIES.map(({ key, icon }) => (
                <Link
                  key={key}
                  to={`/products?category=${key}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                    {icon}
                  </span>
                  {t(`categories.${key}`)}
                  <HiChevronRight className="w-4 h-4 ms-auto opacity-40" />
                </Link>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-100 dark:bg-slate-800 mx-3 mb-6" />

          {/* ── Cart shortcut ── */}
          <div className="px-3">
            <button
              onClick={handleCartClick}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              style={{ boxShadow: '0 4px 14px rgba(37,99,235,0.35)' }}
            >
              <HiShoppingCart className="w-5 h-5" />
              {t('yourCart')}
              {count > 0 && (
                <span className="ms-auto flex items-center justify-center min-w-[22px] h-[22px] px-1 rounded-full bg-white text-brand-700 text-xs font-bold">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-400 dark:text-slate-600 text-center">
            © {new Date().getFullYear()} Gain Zone
          </p>
        </div>
      </aside>
    </>
  );
});
