// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { RiInstagramLine, RiWhatsappLine } from 'react-icons/ri';
import { useLang } from '../../context/LanguageContext';

const SOCIAL_LINKS = [
  {
    icon: <RiInstagramLine className="w-5 h-5" />,
    href: 'https://instagram.com/gainzone.sy',
    label: 'Instagram',
  },
  {
    icon: <RiWhatsappLine className="w-5 h-5" />,
    href: 'https://wa.me/963980562304',
    label: 'WhatsApp',
  },
];

export function Footer() {
  const { t } = useLang();

  const quickLinks = [
    { to: '/',         label: t('home') },
    { to: '/products', label: t('products') },
    { to: '/cart',     label: t('cart') },
  ];

  const categoryLinks = [
    { to: '/products?category=protein',  label: t('categories.protein') },
    { to: '/products?category=creatine', label: t('categories.creatine') },
    { to: '/products?category=vitamins', label: t('categories.vitamins') },
  ];

  return (
    <footer className="relative border-t border-slate-200/60 dark:border-slate-800/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Main footer grid ── */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl">
              <img
                src="/logo.png"
                alt="Gain Zone"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
              {t('footerDesc')}
            </p>
            {/* Social icons — Instagram & WhatsApp only */}
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-brand-100 dark:hover:bg-brand-900/40 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
              {t('footerQuickLinks')}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-150 flex items-center gap-1.5 group focus-visible:outline-none"
                  >
                    <HiArrowTopRightOnSquare className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
              {t('footerCategories')}
            </h3>
            <ul className="space-y-2.5">
              {categoryLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-150 flex items-center gap-1.5 group focus-visible:outline-none"
                  >
                    <HiArrowTopRightOnSquare className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
              {t('footerContact')}
            </h3>
            <ul className="space-y-3">
              {/* Instagram */}
              <li>
                <a
                  href="https://instagram.com/gainzone.sy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group focus-visible:outline-none"
                >
                  <RiInstagramLine className="w-4 h-4 shrink-0 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                  @gainzone.sy
                </a>
              </li>
              {/* WhatsApp */}
              <li>
                <a
                  href="https://wa.me/963980562304"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400 transition-colors group focus-visible:outline-none"
                >
                  <RiWhatsappLine className="w-4 h-4 shrink-0 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
                  +963 980 562 304
                </a>
              </li>
            </ul>

            {/* Fast delivery badge */}
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {t('footerDelivery')}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-5 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Gain Zone. {t('footerRights')}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-600">
            {t('footerTagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}