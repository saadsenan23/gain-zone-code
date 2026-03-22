// src/components/layout/Navbar.jsx
import { memo, useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  HiShoppingCart, HiSun, HiMoon,
  HiMagnifyingGlass, HiBars3, HiGlobeAlt,
} from 'react-icons/hi2';
import { useCart }     from '../../context/CartContext';
import { useLang }     from '../../context/LanguageContext';
import { useTheme }    from '../../context/ThemeContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useDebounce } from '../../hooks/useDebounce';
import { MobileSidebar } from './MobileSidebar';

export const Navbar = memo(function Navbar() {
  const { count, openDrawer }  = useCart();
  const { t, lang, setLang, isRTL } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { currency, toggle: toggleCurrency } = useCurrency();
  const navigate = useNavigate();

  const [search,      setSearch]      = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled,    setScrolled]    = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (debouncedSearch) navigate(`/products?q=${encodeURIComponent(debouncedSearch)}`);
    else if (debouncedSearch === '' && window.location.pathname === '/products')
      navigate('/products', { replace: true });
  }, [debouncedSearch, navigate]);

  const toggleLang = useCallback(() => setLang(l => l === 'en' ? 'ar' : 'en'), [setLang]);

  const navLinks = [
    { to: '/',         label: t('home') },
    { to: '/products', label: t('products') },
    { to: '/cart',     label: t('cart') },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300
          ${scrolled
            ? 'border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#04080f]/90 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* h-20 = 80px — gives the logo enough vertical room */}
          <div className="flex h-20 items-center gap-4">

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="btn-ghost p-2 md:hidden shrink-0"
              aria-label="Open menu"
            >
              <HiBars3 className="w-5 h-5" />
            </button>

            {/* Logo — LEFT in LTR, RIGHT in RTL */}
            <Link
              to="/"
              className={`flex items-center shrink-0 group
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl
                ${isRTL ? 'ms-auto md:ms-0 order-last md:order-first' : ''}`}
            >
              {/*
                h-12      = 48px — increase to h-14 or h-16 if you need bigger
                w-auto    = NEVER set a fixed width — this keeps the aspect ratio correct
                max-w-[180px] = stops a wide logo from overflowing on small screens
              */}
              <img
                src="/logo.png"
                alt="Gain Zone"
                className="h-12 w-auto max-w-[180px] object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                     ${isActive
                       ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                       : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'}`}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Search */}
            <div className="hidden sm:flex flex-1 max-w-xs">
              <div className="relative w-full">
                <HiMagnifyingGlass className="absolute inset-y-0 start-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="search" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder={t('search')} aria-label={t('search')}
                  className="input-field ps-10 py-2 text-sm"
                />
              </div>
            </div>

            {/* Right actions */}
            <div className={`flex items-center gap-0.5 ${isRTL ? '' : 'ms-auto'}`}>

              {/* Currency toggle */}
              <button
                onClick={toggleCurrency}
                aria-label={`Switch currency (${currency})`}
                title={currency === 'USD' ? 'Switch to Syrian Pound' : 'Switch to USD'}
                className={`btn-ghost px-2.5 py-1.5 flex items-center gap-1 text-xs font-bold rounded-xl
                  transition-all duration-150
                  ${currency === 'SYP'
                    ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                    : 'text-slate-600 dark:text-slate-400'}`}
              >
                <span className="text-sm leading-none">
                  {currency === 'USD' ? '$' : 'ل.س'}
                </span>
                <span className="hidden sm:inline tracking-widest">{currency}</span>
              </button>

              {/* Theme */}
              <button onClick={toggleTheme} className="btn-ghost p-2" aria-label={theme === 'dark' ? t('lightMode') : t('darkMode')}>
                {theme === 'dark' ? <HiSun className="w-[18px] h-[18px]" /> : <HiMoon className="w-[18px] h-[18px]" />}
              </button>

              {/* Language */}
              <button onClick={toggleLang} className="btn-ghost px-2.5 py-2 flex items-center gap-1.5" aria-label={t('language')}>
                <HiGlobeAlt className="w-4 h-4" />
                <span className="text-xs font-bold tracking-widest">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>

              {/* Cart */}
              <button onClick={openDrawer} className="btn-ghost p-2 relative" aria-label={`${t('cart')} (${count})`}>
                <HiShoppingCart className="w-[18px] h-[18px]" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-brand-600 text-white text-[10px] font-bold leading-none animate-scale-in">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <div className="sm:hidden pb-3">
            <div className="relative w-full">
              <HiMagnifyingGlass className="absolute inset-y-0 start-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
              <input type="search" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={t('search')} className="input-field ps-10 py-2 text-sm" />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile sidebar */}
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
});