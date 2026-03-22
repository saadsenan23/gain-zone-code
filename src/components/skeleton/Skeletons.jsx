// src/components/skeleton/Skeletons.jsx
import { useState } from 'react';

/** Base skeleton block */
export function Skeleton({ className = '', rounded = 'rounded-xl' }) {
  return <div className={`skeleton ${rounded} ${className}`} />;
}

/** Product card skeleton */
export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" rounded="rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-24" />
        <div className="flex justify-between items-center pt-1">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>
    </div>
  );
}

/** Product grid skeleton */
export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

/** Product detail skeleton */
export function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex gap-2 mb-8">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-36" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <Skeleton className="aspect-square w-full" />
        {/* Details */}
        <div className="space-y-5">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-12 w-32" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-12 flex-1" />
            <Skeleton className="h-12 w-12" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Full-page initial load skeleton */
export function PageSkeleton() {
  return (
    <div className="min-h-screen">
      {/* Navbar skeleton */}
      <div className="sticky top-0 z-50 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-4">
          <Skeleton className="h-8 w-32" />
          <div className="hidden md:flex gap-4">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-14" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-64 hidden sm:block" />
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="relative overflow-hidden">
        <Skeleton className="h-[480px] sm:h-[560px] w-full" rounded="rounded-none" />
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Skeleton className="h-7 w-48 mb-6" />
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Skeleton className="h-7 w-48 mb-6" />
        <ProductGridSkeleton count={4} />
      </div>
    </div>
  );
}

/** Lazy image with skeleton placeholder */
export function LazyImage({ src, alt, className = '', containerClassName = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError]   = useState(false);

  const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%231e293b' width='400' height='300'/%3E%3Ctext fill='%2364748b' font-size='14' x='50%25' y='50%25' text-anchor='middle' dy='.35em'%3EImage unavailable%3C/text%3E%3C/svg%3E";

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Skeleton shown until image loads */}
      {!loaded && (
        <div className="absolute inset-0 skeleton pointer-events-none" />
      )}
      <img
        src={error ? FALLBACK : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true); }}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
}
