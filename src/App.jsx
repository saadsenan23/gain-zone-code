// src/App.jsx
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider }      from './context/ThemeContext';
import { LanguageProvider }   from './context/LanguageContext';
import { CartProvider }       from './context/CartContext';
import { ProductsProvider }   from './context/ProductsContext';
import { CurrencyProvider }   from './context/CurrencyContext';
import { CheckoutProvider, useCheckout } from './context/CheckoutContext';
import { Layout }             from './components/layout/Layout';
import { AdminPanel }         from './components/admin/AdminPanel';
import { CheckoutModal }      from './components/checkout/CheckoutModal';
import { useAdminShortcut }   from './hooks/useAdminShortcut';
import { PageSkeleton }       from './components/skeleton/Skeletons';
import { ProductTransitionProvider } from './components/product/ProductTransitionLoader';

// ─── ScrollToTop ──────────────────────────────────────────────────────────────
// Placed inside BrowserRouter so it has access to router context.
// Fires on every pathname change — scrolls instantly to top so the user
// always lands at the beginning of the new page (product image, title, etc).
// Using 'instant' (not 'smooth') because the ProductTransitionLoader already
// provides the visual transition — a second smooth scroll would feel sluggish.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const HomePage          = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const ProductsPage      = lazy(() => import('./pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const CartPage          = lazy(() => import('./pages/CartPage').then(m => ({ default: m.CartPage })));

function AppShell() {
  const { adminOpen, setAdminOpen } = useAdminShortcut();
  const { open: checkoutOpen, closeCheckout } = useCheckout();

  return (
    <ProductTransitionProvider>
      <ScrollToTop />
      {/*
        Layout contains: AnimatedBackground (filter:blur children) + sticky Navbar.
        The filter:blur on AnimatedBackground's children promotes Layout's stacking
        context. By rendering CheckoutModal and AdminPanel OUTSIDE Layout here,
        they are siblings of Layout in the DOM — they are never trapped inside
        Layout's stacking context, so their z-index values are absolute and always win.
      */}
      <Layout>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/"             element={<HomePage />} />
            <Route path="/products"     element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart"         element={<CartPage />} />
            <Route path="*"             element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>

      {/*
        Both modals render as siblings of <Layout>, not children of it.
        Their position:fixed + z-index values are evaluated against the
        root stacking context (the <html> element), so nothing can ever
        overlap them from inside Layout.

        Z-index hierarchy (clean, intentional):
          Navbar (sticky)           z-40
          Cart drawer               z-[50] / z-[55]
          Mobile sidebar            z-[60] / z-[70]
          Admin panel               z-[100]
          Checkout modal overlay    z-[200]
          Checkout modal card       z-[201]
      */}
      <AdminPanel   open={adminOpen}     onClose={() => setAdminOpen(false)} />
      <CheckoutModal open={checkoutOpen} onClose={closeCheckout} />
    </ProductTransitionProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <CurrencyProvider>
            <ProductsProvider>
              <CartProvider>
                <CheckoutProvider>
                  <AppShell />
                </CheckoutProvider>
              </CartProvider>
            </ProductsProvider>
          </CurrencyProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-4 page-enter">
      <p className="font-display text-8xl font-black text-brand-600 dark:text-brand-400">404</p>
      <h1 className="section-title">Page not found</h1>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm">The page you're looking for doesn't exist.</p>
      <a href="/" className="btn-primary mt-2">Go Home</a>
    </div>
  );
}
