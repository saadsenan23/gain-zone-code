// src/hooks/useFilteredProducts.js
import { useMemo } from 'react';

export function useFilteredProducts(products = [], { category, search, sort } = {}) {
  return useMemo(() => {
    if (!Array.isArray(products)) return [];
    let list = [...products];
    if (category && category !== 'all') {
      list = list.filter(p => p.category === category);
    }
    if (search?.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(p =>
        p.title?.toLowerCase().includes(q) ||
        p.titleAr?.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'priceLow':  list.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': list.sort((a, b) => b.price - a.price); break;
      case 'newest':    list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)); break;
      default: break;
    }
    return list;
  }, [products, category, search, sort]);
}
