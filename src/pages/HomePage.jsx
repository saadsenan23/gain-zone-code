// src/pages/HomePage.jsx
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiShieldCheck, HiTruck, HiStar, HiChevronRight } from 'react-icons/hi2';
import { RiFlashlightFill } from 'react-icons/ri';
import { GiMuscleUp } from 'react-icons/gi';
import { MdScience } from 'react-icons/md';
import { RiMedicineBottleFill } from 'react-icons/ri';
import { useProducts } from '../context/ProductsContext';
import { useLang } from '../context/LanguageContext';
import { ProductCard } from '../components/product/ProductCard';

const CATEGORIES = [
  { key: 'protein',  icon: <GiMuscleUp className="w-6 h-6" />,           color: 'from-blue-500 to-blue-700' },
  { key: 'creatine', icon: <MdScience className="w-6 h-6" />,             color: 'from-purple-500 to-purple-700' },
  { key: 'vitamins', icon: <RiMedicineBottleFill className="w-6 h-6" />,  color: 'from-amber-400 to-orange-500' },
];

export function HomePage() {
  const { products } = useProducts();
  const { t } = useLang();
  const featured = useMemo(() => products.filter(p => p.featured).slice(0, 4), [products]);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden min-h-[520px] sm:min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900" aria-hidden="true" />
        <div className="absolute inset-0 opacity-20" aria-hidden="true"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(96,165,250,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(37,99,235,0.3) 0%, transparent 50%)' }} />
        <div className="absolute inset-0 opacity-10" aria-hidden="true"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold mb-6 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {t('heroBadge')}
            </div>

            {/* Single-line premium headline */}
            <h1 className="font-display font-black text-white leading-tight tracking-tight mb-5
                           text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {t('heroHeadline')}
            </h1>

            <p className="text-base sm:text-lg text-blue-100/90 mb-10 max-w-lg leading-relaxed">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-white text-brand-700 font-bold text-sm sm:text-base hover:bg-blue-50 transition-all duration-150 shadow-lg hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                {t('shopNow')}
                <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-all duration-150 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                {t('exploreProducts')}
              </Link>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap items-center gap-5 mt-10 pt-8 border-t border-white/10">
              {[
                { icon: <HiShieldCheck className="w-4 h-4" />, text: t('gmpCertified') },
                { icon: <HiStar className="w-4 h-4" />,        text: t('ratingBadge') },
                { icon: <HiTruck className="w-4 h-4" />,       text: t('fastDelivery') },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-2 text-blue-200 text-sm">
                  {item.icon}<span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── TOP 3 CATEGORIES ─── */}
        <section className="py-14" aria-label="Categories">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">{t('shopByGoal')}</h2>
            <Link to="/products" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 flex items-center gap-1 transition-colors">
              {t('viewAll')} <HiChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.key} to={`/products?category=${cat.key}`}
                className="group flex items-center gap-4 p-5 card hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-md hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-200 shrink-0`}>
                  {cat.icon}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-base group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors capitalize">
                    {t(`categories.${cat.key}`)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {products.filter(p => p.category === cat.key).length} {t('productsCount')}
                  </p>
                </div>
                <HiArrowRight className="w-4 h-4 text-slate-400 ms-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </section>

        {/* ─── FEATURED ─── */}
        {featured.length > 0 && (
          <section className="py-6 pb-14" aria-label={t('featuredProducts')}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="section-title">{t('featuredProducts')}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('handPicked')}</p>
              </div>
              <Link to="/products" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 flex items-center gap-1 transition-colors">
                {t('viewAll')} <HiChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((product, i) => (
                <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── WHY US ─── */}
        <section className="py-6 pb-20">
          <h2 className="section-title text-center mb-10">{t('whyUs')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: <HiShieldCheck className="w-7 h-7 text-brand-600" />, title: t('labTested'),       desc: t('labTestedDesc') },
              { icon: <RiFlashlightFill className="w-7 h-7 text-brand-600" />, title: t('clinicallyDosed'), desc: t('clinicallyDosedDesc') },
              { icon: <HiStar className="w-7 h-7 text-brand-600" />,          title: t('athleteTrusted'),  desc: t('athleteTrustedDesc') },
            ].map(card => (
              <div key={card.title} className="card p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center mb-4">{card.icon}</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{card.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
