"use client";

// ============================================================
// FinFamília — ThemeProvider
//
// Manages light/dark theme state, persists to localStorage,
// and applies the "dark" class to the <html> element so that
// Tailwind's `dark:` utilities and our CSS custom properties
// work everywhere.
//
// Usage:
//   // In layout.tsx — wrap the app once
//   <ThemeProvider defaultTheme="dark">
//     {children}
//   </ThemeProvider>
//
//   // In any component
//   const { theme, toggleTheme, setTheme, isDark } = useTheme();
// ============================================================

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// ----------------------------------------------------------
// Types
// ----------------------------------------------------------

export type Theme = "light" | "dark";

export interface ThemeContextValue {
  /** The currently active theme. */
  theme: Theme;
  /** Whether the dark theme is active (convenience shorthand). */
  isDark: boolean;
  /** Set a specific theme. */
  setTheme: (theme: Theme) => void;
  /** Toggle between light and dark. */
  toggleTheme: () => void;
}

// ----------------------------------------------------------
// Context
// ----------------------------------------------------------

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  isDark: true,
  setTheme: () => {},
  toggleTheme: () => {},
});

// ----------------------------------------------------------
// Hook
// ----------------------------------------------------------

/**
 * Returns the current theme state and controls.
 * Must be used inside a <ThemeProvider>.
 */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

// ----------------------------------------------------------
// Provider
// ----------------------------------------------------------

const STORAGE_KEY = "finfamilia-theme";

interface ThemeProviderProps {
  children: ReactNode;
  /**
   * Theme to apply before the user's saved preference is loaded.
   * Defaults to "dark" — the primary design intent of FinFamília.
   */
  defaultTheme?: Theme;
}

/**
 * Reads the user's saved preference or falls back to the default.
 * Called both on the server (returns defaultTheme) and on the
 * client (reads localStorage).
 */
function resolveInitialTheme(defaultTheme: Theme): Theme {
  if (typeof window === "undefined") return defaultTheme;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* localStorage blocked (private browsing, etc.) */
  }
  return defaultTheme;
}

/**
 * Applies or removes the "dark" class on <html> and persists the
 * selection to localStorage.
 */
function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* localStorage blocked */
  }
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
}: ThemeProviderProps) {
  // Initialise from localStorage on the client immediately to
  // minimise any flash of the wrong theme.
  const [theme, setThemeState] = useState<Theme>(() =>
    resolveInitialTheme(defaultTheme)
  );

  // Sync the DOM on every theme change (including first render).
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Also respond to changes in another tab.
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (
        e.key === STORAGE_KEY &&
        (e.newValue === "light" || e.newValue === "dark")
      ) {
        setThemeState(e.newValue);
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    // applyTheme is also called by the effect above, but calling it
    // here synchronously removes any 1-frame flicker.
    applyTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider value={{ theme, isDark, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ----------------------------------------------------------
// Inline script — prevents flash of wrong theme (FOFT)
//
// Render this <script> tag as the very first child of <head>
// in your root layout to synchronously apply the saved theme
// before any CSS or hydration runs.
//
// Usage in layout.tsx:
//   <head>
//     <ThemeScript defaultTheme="dark" />
//     ...
//   </head>
// ----------------------------------------------------------

interface ThemeScriptProps {
  defaultTheme?: Theme;
}

/**
 * A blocking inline <script> that reads localStorage and applies the
 * "dark" class to <html> before the page paints.  Eliminates the
 * flash-of-wrong-theme on hard reload.
 */
export function ThemeScript({ defaultTheme = "dark" }: ThemeScriptProps) {
  const script = `
(function(){
  try {
    var t = localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
    if (t === 'dark' || t === 'light') {
      if (t === 'dark') document.documentElement.classList.add('dark');
    } else if (${JSON.stringify(defaultTheme)} === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch(e){}
})();
`.trim();

  return (
    <script
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
