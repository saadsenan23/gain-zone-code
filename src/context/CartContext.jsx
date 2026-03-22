// src/context/CartContext.jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.product.id);
      if (existing) {
        return { ...state, items: state.items.map(i =>
          i.id === action.product.id ? { ...i, quantity: i.quantity + (action.qty ?? 1) } : i
        )};
      }
      return { ...state, items: [...state.items, { ...action.product, quantity: action.qty ?? 1 }] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'UPDATE_QTY':
      if (action.qty < 1) return { ...state, items: state.items.filter(i => i.id !== action.id) };
      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, quantity: action.qty } : i) };
    case 'CLEAR':
      return { ...state, items: [] };
    case 'OPEN_DRAWER':  return { ...state, drawerOpen: true };
    case 'CLOSE_DRAWER': return { ...state, drawerOpen: false };
    case 'TOGGLE_DRAWER': return { ...state, drawerOpen: !state.drawerOpen };
    default: return state;
  }
}

function initCart() {
  try {
    const saved = localStorage.getItem('gain_zone_cart');
    return saved ? { items: JSON.parse(saved), drawerOpen: false } : { items: [], drawerOpen: false };
  } catch { return { items: [], drawerOpen: false }; }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initCart);

  useEffect(() => {
    localStorage.setItem('gain_zone_cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart    = useCallback((product, qty = 1) => dispatch({ type: 'ADD', product, qty }), []);
  const removeItem   = useCallback((id) => dispatch({ type: 'REMOVE', id }), []);
  const updateQty    = useCallback((id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty }), []);
  const clearCart    = useCallback(() => dispatch({ type: 'CLEAR' }), []);
  const openDrawer   = useCallback(() => dispatch({ type: 'OPEN_DRAWER' }), []);
  const closeDrawer  = useCallback(() => dispatch({ type: 'CLOSE_DRAWER' }), []);
  const toggleDrawer = useCallback(() => dispatch({ type: 'TOGGLE_DRAWER' }), []);

  const totals = useMemo(() => ({
    count:    state.items.reduce((s, i) => s + i.quantity, 0),
    subtotal: state.items.reduce((s, i) => s + i.price * i.quantity, 0),
  }), [state.items]);

  const value = useMemo(() => ({
    ...state, ...totals,
    addToCart, removeItem, updateQty, clearCart, openDrawer, closeDrawer, toggleDrawer,
  }), [state, totals, addToCart, removeItem, updateQty, clearCart, openDrawer, closeDrawer, toggleDrawer]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
