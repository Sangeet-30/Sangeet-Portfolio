import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  themeMode: 'system',
  toggleTheme: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = 'sangeet-theme';

function getStoredMode() {
  if (typeof window === 'undefined') return 'system';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'system';
}

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersLight && !prefersDark) return 'light';
  return 'dark';
}

function applyThemeToDom(resolvedTheme) {
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(resolvedTheme);
  root.setAttribute('data-theme', resolvedTheme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', resolvedTheme === 'dark' ? '#09090F' : '#FAFAFC');
  }
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(getStoredMode);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  const theme = themeMode === 'system' ? systemTheme : themeMode;

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const lightMedia = window.matchMedia('(prefers-color-scheme: light)');
    const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      setSystemTheme(getSystemTheme());
    };
    lightMedia.addEventListener?.('change', handleSystemChange);
    darkMedia.addEventListener?.('change', handleSystemChange);
    return () => {
      lightMedia.removeEventListener?.('change', handleSystemChange);
      darkMedia.removeEventListener?.('change', handleSystemChange);
    };
  }, []);

  const setTheme = (nextMode) => {
    const validMode =
      nextMode === 'light' || nextMode === 'dark' || nextMode === 'system' ? nextMode : 'system';
    setThemeMode(validMode);
    if (validMode === 'system') {
      setSystemTheme(getSystemTheme());
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, validMode);
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleTheme = () => {
    const osTheme = getSystemTheme();
    if (themeMode === 'system') {
      setTheme(osTheme === 'dark' ? 'light' : 'dark');
    } else if (themeMode !== osTheme) {
      setTheme(osTheme);
    } else {
      setTheme('system');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, themeMode, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
