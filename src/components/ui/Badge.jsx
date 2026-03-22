// src/components/ui/Badge.jsx
export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    blue:    'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300',
    green:   'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    red:     'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    orange:  'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    purple:  'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function StarRating({ rating, reviewCount, size = 'sm' }) {
  const full    = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const empty   = 5 - full - (hasHalf ? 1 : 0);
  const sz      = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: full }).map((_, i) => <StarIcon key={`f${i}`} type="full" cls={sz} />)}
        {hasHalf && <StarIcon type="half" cls={sz} />}
        {Array.from({ length: empty }).map((_, i) => <StarIcon key={`e${i}`} type="empty" cls={sz} />)}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-slate-500 dark:text-slate-400">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}

function StarIcon({ type, cls }) {
  const base = `${cls}`;
  if (type === 'full')  return <svg className={`${base} text-amber-400`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>;
  if (type === 'empty') return <svg className={`${base} text-slate-300 dark:text-slate-600`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>;
  return (
    <svg className={`${base} text-amber-400`} viewBox="0 0 20 20">
      <defs><linearGradient id="hg"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="transparent"/></linearGradient></defs>
      <path fill="url(#hg)" stroke="currentColor" strokeWidth="0.5" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
    </svg>
  );
}

export function Toast({ message, type = 'success', onClose }) {
  const colors = { success: 'bg-green-600', error: 'bg-red-600', info: 'bg-brand-600', warning: 'bg-orange-500' };
  const icons  = {
    success: '✓',
    error:   '✕',
    info:    'ℹ',
    warning: '⚠',
  };
  return (
    <div className={`fixed bottom-6 end-6 z-[200] flex items-center gap-3 px-4 py-3 rounded-2xl text-white text-sm font-medium shadow-2xl ${colors[type]} animate-slide-up`}>
      <span className="text-base">{icons[type]}</span>
      <span>{message}</span>
      <button onClick={onClose} aria-label="Dismiss" className="opacity-70 hover:opacity-100 transition-opacity ms-1">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  );
}
