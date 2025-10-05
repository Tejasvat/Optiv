import React, { useEffect, useState, useCallback } from 'react';
import { Sun, Moon } from 'lucide-react';
import { Button } from '../components/ui/button';

// ThemeToggle supports two modes:
// - Controlled: receive `theme` and `toggleTheme` props (existing behavior)
// - Uncontrolled: manage theme internally (adds/removes `.dark` on <html>
//   and persists preference to localStorage)
export const ThemeToggle = ({ theme, toggleTheme }) => {
  const isControlled = typeof toggleTheme === 'function' && typeof theme === 'string';

  const getInitialTheme = () => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  };

  const [localTheme, setLocalTheme] = useState(getInitialTheme);

  const applyThemeToDocument = useCallback((t) => {
    const root = document.documentElement;
    if (!root) return;
    if (t === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, []);

  useEffect(() => {
    if (!isControlled) {
      applyThemeToDocument(localTheme);
    } else {
      // if controlled, reflect prop value on mount
      applyThemeToDocument(theme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isControlled) {
      applyThemeToDocument(localTheme);
      try { localStorage.setItem('theme', localTheme); } catch (e) {}
    }
  }, [localTheme, applyThemeToDocument, isControlled]);

  const handleToggle = () => {
    if (isControlled) {
      toggleTheme();
    } else {
      setLocalTheme((prev) => {
        const next = prev === 'dark' ? 'light' : 'dark';
        // apply immediately so UI updates without waiting for effect
        applyThemeToDocument(next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        return next;
      });
    }
  };

  const currentTheme = isControlled ? theme : localTheme;

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggle}
      className="rounded-full"
    >
      {currentTheme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  );
};

export default ThemeToggle;