// src/context/LanguageContext.jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../features/i18n/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  // Default to Arabic on first load — persisted in localStorage
  const [lang, setLang] = useState(() => localStorage.getItem('gain_zone_lang') || 'ar');

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    // Font is fully controlled by CSS [dir="rtl"] * rule in index.css
    // No inline style needed — CSS wins over Tailwind utilities via !important
    document.body.style.fontFamily = '';
    localStorage.setItem('gain_zone_lang', lang);
  }, [lang]);

  const t = useCallback((key) => {
    const keys = key.split('.');
    let val = translations[lang];
    for (const k of keys) { val = val?.[k]; if (val === undefined) return key; }
    return val ?? key;
  }, [lang]);

  const isRTL = lang === 'ar';

  const value = useMemo(() => ({ lang, setLang, t, isRTL }), [lang, setLang, t, isRTL]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be inside LanguageProvider');
  return ctx;
};
