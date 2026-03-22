// src/hooks/useToast.js
import { useCallback, useState } from 'react';

export function useToast(duration = 3000) {
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    const t = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(t);
  }, [duration]);
  const dismissToast = useCallback(() => setToast(null), []);
  return { toast, showToast, dismissToast };
}

// src/hooks/useAdminShortcut.js — re-exported below for convenience
