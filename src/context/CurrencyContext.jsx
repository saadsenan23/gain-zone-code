// src/context/CurrencyContext.jsx
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CurrencyContext = createContext(null);

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$',  label: 'USD',  rate: 1,      locale: 'en-US' },
  SYP: { code: 'SYP', symbol: 'ل.س', label: 'SYP', rate: 12000,  locale: 'ar-SY' },
};

const USD_TO_SYP = 12000;

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem('gain_zone_currency');
    // Default to SYP on first visit — falls back to saved preference
    return saved === 'USD' ? 'USD' : 'SYP';
  });

  const toggle = useCallback(() => {
    setCurrency(prev => {
      const next = prev === 'USD' ? 'SYP' : 'USD';
      localStorage.setItem('gain_zone_currency', next);
      return next;
    });
  }, []);

  /**
   * formatPrice(price) — converts from base USD and formats with the
   * active currency. Used as a drop-in replacement for the old formatPrice
   * util — all existing components just need to use this from context.
   */
  const formatPrice = useCallback((usdPrice) => {
    if (currency === 'SYP') {
      const syp = usdPrice * USD_TO_SYP;
      // Format SYP as whole numbers with thousands separator
      return `${new Intl.NumberFormat('en-US').format(Math.round(syp))} ل.س`;
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(usdPrice);
  }, [currency]);

  const value = useMemo(() => ({
    currency,
    toggle,
    formatPrice,
    info: CURRENCIES[currency],
  }), [currency, toggle, formatPrice]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be inside CurrencyProvider');
  return ctx;
};
