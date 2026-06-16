import { useState } from 'react';
import { LIGHT, DARK } from '../data/constants';

export default function useDarkMode() {
  const [dark, setDark] = useState(() => {
    try {
      const stored = localStorage.getItem('np-theme');
      if (stored) return stored === 'dark';
    } catch {}
    return true;
  });

  const toggle = () => {
    setDark(prev => {
      const next = !prev;
      try { localStorage.setItem('np-theme', next ? 'dark' : 'light'); }
      catch {}
      return next;
    });
  };

  return { dark, toggle, t: dark ? DARK : LIGHT };
}
