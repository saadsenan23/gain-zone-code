// src/pages/ProductDetailPage.jsx
import { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { HiShoppingCart, HiArrowLeft, HiMinus, HiPlus, HiCheck, HiShieldCheck, HiTruck } from 'react-icons/hi2';
import { RiFlashlightFill, RiMedalFill } from 'react-icons/ri';
import { useProducts } from '../context/ProductsContext';
import { useCart } from '../context/CartContext';
import { useLang } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';
import { StarRating, Badge } from '../components/ui/Badge';
import { ProductCard } from '../components/product/ProductCard';
import { ProductDetailSkeleton, LazyImage } from '../components/skeleton/Skeletons';

export function ProductDetailPage() {
  const { id } = useParams();
  const { products, getProduct } = useProducts();
  const { addToCart, openDrawer } = useCart();
  const { t, lang } = useLang();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    setLoading(true);
    mountedRef.current = true;
    const timer = setTimeout(() => { if (mountedRef.current) setLoading(false); }, 350);
    return () => { clearTimeout(timer); mountedRef.current = false; };
  }, [id]);

  const product = getProduct(id);
  const related = useMemo(
    () => products.filter(p => p.id !== product?.id && p.category === product?.category).slice(0, 4),
    [products, product]
  );

  if (loading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="section-title mb-4">Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn-primary">Back to Products</button>
      </div>
    );
  }

  const title       = lang === 'ar' && product.titleAr ? product.titleAr : product.title;
  const description = lang === 'ar' && product.descriptionAr ? product.descriptionAr : product.description;
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = async () => {
    if (isOutOfStock || adding) return;
    setAdding(true);
    addToCart(product, qty);
    openDrawer();
    await new Promise(r => setTimeout(r, 700));
    if (mountedRef.current) { setAdding(false); setAdded(true); }
    await new Promise(r => setTimeout(r, 1500));
    if (mountedRef.current) setAdded(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <li><Link to="/" className="hover:text-brand-600 transition-colors">{t('home')}</Link></li>
          <li>/</li>
          <li><Link to="/products" className="hover:text-brand-600 transition-colors">{t('products')}</Link></li>
          <li>/</li>
          <li className="text-slate-900 dark:text-white font-medium truncate max-w-[200px]" aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
          <LazyImage src={product.image} alt={title} containerClassName="w-full h-full" />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="default" className="capitalize">{t(`categories.${product.category}`) || product.category}</Badge>
            {product.badge && <Badge variant="blue"><RiFlashlightFill className="w-3 h-3" />{product.badge}</Badge>}
            {product.featured && <Badge variant="orange"><RiMedalFill className="w-3 h-3" />Featured</Badge>}
            <Badge variant={isOutOfStock ? 'red' : 'green'}>{isOutOfStock ? t('outOfStock') : t('inStock')}</Badge>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">{title}</h1>
          {product.rating > 0 && <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />}
          <div className="font-display text-4xl font-black text-slate-900 dark:text-white">{formatPrice(product.price)}</div>

          {product.servings && (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {product.servings} {t('servings')} · {formatPrice(product.price / product.servings)} {t('perServing')}
            </p>
          )}

          {product.flavor?.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">{t('flavors')}</p>
              <div className="flex flex-wrap gap-2">
                {product.flavor.map(f => (
                  <span key={f} className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">{f}</span>
                ))}
              </div>
            </div>
          )}

          {description && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">{t('description')}</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{description}</p>
            </div>
          )}

          {!isOutOfStock && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">{t('quantity')}</p>
              <div className="inline-flex items-center rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1}
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors focus-visible:outline-none">
                  <HiMinus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-slate-900 dark:text-white select-none">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock || 99, q + 1))} disabled={qty >= (product.stock || 99)}
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors focus-visible:outline-none">
                  <HiPlus className="w-4 h-4" />
                </button>
              </div>
              {product.stock && product.stock <= 10 && (
                <p className="text-sm text-orange-600 dark:text-orange-400 mt-2 font-medium">Only {product.stock} left!</p>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={handleAddToCart} disabled={isOutOfStock || adding}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                ${added ? 'bg-green-600 text-white' : 'btn-primary'}`}>
              {adding
                ? <><svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg> {t('addToCart')}…</>
                : added
                  ? <><HiCheck className="w-5 h-5" /> Added to Cart!</>
                  : <><HiShoppingCart className="w-5 h-5" /> {t('addToCart')}</>
              }
            </button>
            <Link to="/products" className="btn-secondary px-4 rounded-2xl" aria-label={t('backToProducts')}>
              <HiArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><HiShieldCheck className="w-3.5 h-3.5 text-green-500" /> Lab Tested</span>
            <span className="flex items-center gap-1.5"><RiFlashlightFill className="w-3.5 h-3.5 text-brand-500" /> GMP Certified</span>
            <span className="flex items-center gap-1.5"><HiTruck className="w-3.5 h-3.5 text-brand-500" /> Fast Delivery $75+</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-label={t('relatedProducts')}>
          <h2 className="section-title mb-6">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
