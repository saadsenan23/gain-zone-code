// src/hooks/useAdminShortcut.js
import { useCallback, useEffect, useState } from 'react';

/**
 * Listens for Ctrl+Shift+A (or Cmd+Shift+A on Mac) and toggles the admin panel.
 * Completely hidden from the UI — no buttons, no links.
 */
export function useAdminShortcut() {
  const [adminOpen, setAdminOpen] = useState(false);

  const handleKeydown = useCallback((e) => {
    const isMac  = navigator.platform.toUpperCase().includes('MAC');
    const ctrlOk = isMac ? e.metaKey : e.ctrlKey;
    if (ctrlOk && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      setAdminOpen(prev => !prev);
    }
    if (e.key === 'Escape') {
      setAdminOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [handleKeydown]);

  return { adminOpen, setAdminOpen };
}
