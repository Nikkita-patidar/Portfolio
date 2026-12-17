import { useCallback, useEffect, useState } from 'react';

/**
 * Light / dark theme hook.
 * - The theme is stored as `data-theme` on <html>; CSS variables switch on it.
 * - The choice is saved in localStorage so it survives page reloads.
 * - index.html sets the initial value before React loads (no flash).
 */
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage may be blocked (private mode) — ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    []
  );

  return { theme, toggleTheme };
}
