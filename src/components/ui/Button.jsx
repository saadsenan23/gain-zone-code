// src/components/ui/Button.jsx
import { memo } from 'react';

const variants = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  ghost:     'btn-ghost',
  danger:    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-sm hover:bg-red-700 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed',
};
const sizes = { sm: 'px-3 py-1.5 text-xs !rounded-lg', md: '', lg: 'px-7 py-3.5 text-base' };

export const Button = memo(function Button({ variant = 'primary', size = 'md', loading = false, disabled = false, className = '', children, ...props }) {
  return (
    <button disabled={disabled || loading} className={`${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </button>
  );
});
