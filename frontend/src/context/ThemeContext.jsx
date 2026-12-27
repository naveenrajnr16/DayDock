/**
 * ThemeContext.jsx
 * 
 * Manages light/dark mode for the entire application.
 * - Reads the user's saved preference from localStorage
 * - Falls back to system preference if no saved preference
 * - Applies the 'dark' class to the <html> element
 * - Provides a toggle function to switch themes
 */

import { createContext, useContext, useState, useEffect } from 'react';

// Create the context - this is like a "global store" for theme data
const ThemeContext = createContext();

/**
 * ThemeProvider Component
 * Wrap your app with this to give all children access to theme data.
 * 
 * Usage:
 *   <ThemeProvider>
 *     <App />
 *   </ThemeProvider>
 */
export function ThemeProvider({ children }) {
  // Initialize theme from localStorage, or default to 'light'
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('daydock-theme');
    if (saved) return saved;

    // Migrate legacy theme preference if present
    const legacy = localStorage.getItem('eventsphere-theme');
    if (legacy) {
      localStorage.setItem('daydock-theme', legacy);
      localStorage.removeItem('eventsphere-theme');
      return legacy;
    }
    
    // Check if user's system prefers dark mode
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Whenever theme changes, update the <html> element and localStorage
  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Save to localStorage so the preference persists across page reloads
    localStorage.setItem('daydock-theme', theme);
  }, [theme]);

  // Simple toggle function
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // The value object that all children can access
  const value = {
    theme,       // Current theme: 'light' or 'dark'
    toggleTheme, // Function to switch themes
    isDark: theme === 'dark', // Convenience boolean
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom hook to use the theme context.
 * 
 * Usage in any component:
 *   const { theme, toggleTheme, isDark } = useTheme();
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
