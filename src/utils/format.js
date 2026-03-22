// src/utils/format.js
export const formatPrice = (price, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price);

export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
