// src/components/product/ProductTransitionLoader.jsx
// Intercepts product link clicks to show a premium skeleton overlay before navigation.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ─── Shimmer bar ──────────────────────────────────────────────────────────────
function ShimmerBar({ className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-700 ${className}`}>
      <div className="absolute inset-0 shimmer-sweep" />
    </div>
  );
}

// ─── Full-screen product transition overlay ───────────────────────────────────
function ProductLoader({ visible, onDone }) {
  const [phase, setPhase] = useState('enter'); // enter | hold | exit

  useEffect(() => {
    if (!visible) return;
    setPhase('enter');
    // Hold skeleton for ~600ms then fade out
    const hold = setTimeout(() => setPhase('exit'), 620);
    // Notify parent after exit animation completes
    const done = setTimeout(() => onDone(), 900);
    return () => { clearTimeout(hold); clearTimeout(done); };
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        opacity: phase === 'exit' ? 0 : 1,
        transition: phase === 'exit' ? 'opacity 0.28s ease-out' : 'opacity 0.18s ease-in',
      }}
      className="fixed inset-0 z-[90] bg-white dark:bg-slate-950 overflow-hidden"
    >
      {/* Top progress bar */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-brand-500 rounded-full"
          style={{
            width: phase === 'exit' ? '100%' : '70%',
            transition: 'width 0.55s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>

      {/* Skeleton layout matching ProductDetailPage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-14">
        {/* Breadcrumb */}
        <div className="flex gap-2 mb-8 items-center">
          <ShimmerBar className="h-3.5 w-12" />
          <div className="w-3 h-px bg-slate-200 dark:bg-slate-700" />
          <ShimmerBar className="h-3.5 w-20" />
          <div className="w-3 h-px bg-slate-200 dark:bg-slate-700" />
          <ShimmerBar className="h-3.5 w-40" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left – image area */}
          <div>
            <ShimmerBar className="aspect-square w-full rounded-2xl" />
            {/* Thumbnail strip */}
            <div className="flex gap-3 mt-4">
              {[...Array(4)].map((_, i) => (
                <ShimmerBar key={i} className="w-16 h-16 rounded-xl flex-shrink-0" />
              ))}
            </div>
          </div>

          {/* Right – info area */}
          <div className="flex flex-col gap-5 pt-2">
            {/* Badges */}
            <div className="flex gap-2">
              <ShimmerBar className="h-6 w-20 rounded-full" />
              <ShimmerBar className="h-6 w-16 rounded-full" />
            </div>
            {/* Title */}
            <div className="space-y-2.5">
              <ShimmerBar className="h-9 w-full" />
              <ShimmerBar className="h-9 w-3/4" />
            </div>
            {/* Stars */}
            <ShimmerBar className="h-5 w-36" />
            {/* Price */}
            <ShimmerBar className="h-12 w-32" />
            {/* Description lines */}
            <div className="space-y-2 pt-1">
              <ShimmerBar className="h-4 w-full" />
              <ShimmerBar className="h-4 w-full" />
              <ShimmerBar className="h-4 w-5/6" />
              <ShimmerBar className="h-4 w-4/6" />
            </div>
            {/* CTA row */}
            <div className="flex gap-3 pt-2">
              <ShimmerBar className="h-12 flex-1" />
              <ShimmerBar className="h-12 w-12 rounded-xl" />
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-1">
              {[...Array(3)].map((_, i) => (
                <ShimmerBar key={i} className="h-8 w-28 rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .shimmer-sweep {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255,255,255,0.55) 40%,
            rgba(255,255,255,0.75) 50%,
            rgba(255,255,255,0.55) 60%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: sweep 1.6s infinite linear;
        }
        .dark .shimmer-sweep {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255,255,255,0.07) 40%,
            rgba(255,255,255,0.13) 50%,
            rgba(255,255,255,0.07) 60%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: sweep 1.6s infinite linear;
        }
        @keyframes sweep {
          from { background-position: 200% 0; }
          to   { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}

// ─── Hook: attach to any product link ────────────────────────────────────────
// Use this hook in ProductCard to intercept navigation.
export function useProductTransition() {
  const navigate = useNavigate();
  const [loading, setLoading]   = useState(false);
  const pendingRef = useRef(null);

  // Called when user clicks a product link
  const handleProductClick = useCallback((e, href) => {
    e.preventDefault();
    pendingRef.current = href;
    setLoading(true);
  }, []);

  // Called by ProductLoader when its animation finishes
  const handleLoaderDone = useCallback(() => {
    if (pendingRef.current) {
      navigate(pendingRef.current);
      pendingRef.current = null;
    }
    setLoading(false);
  }, [navigate]);

  return { loading, handleProductClick, handleLoaderDone };
}

// ─── Provider: wraps app so loader is accessible everywhere ──────────────────
import { createContext, useContext } from 'react';

const TransitionCtx = createContext(null);

export function ProductTransitionProvider({ children }) {
  const { loading, handleProductClick, handleLoaderDone } = useProductTransition();
  return (
    <TransitionCtx.Provider value={{ handleProductClick }}>
      {children}
      <ProductLoader visible={loading} onDone={handleLoaderDone} />
    </TransitionCtx.Provider>
  );
}

export function useProductNav() {
  return useContext(TransitionCtx);
}
