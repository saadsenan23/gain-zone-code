// src/context/CheckoutContext.jsx
// Separates "who opens checkout" from "where checkout renders".
// CartPage calls openCheckout(); the modal renders in AppShell,
// completely outside Layout's stacking context.
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openCheckout  = useCallback(() => setOpen(true),  []);
  const closeCheckout = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, openCheckout, closeCheckout }),
    [open, openCheckout, closeCheckout]
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be inside CheckoutProvider');
  return ctx;
}
