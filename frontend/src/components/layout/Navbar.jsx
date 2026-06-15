/**
 * Navbar.jsx
 * 
 * Top navigation bar that sits above the main content.
 * Contains:
 * - Hamburger menu (mobile only)
 * - Search bar
 * - Theme toggle (light/dark)
 * - Notifications icon
 * - User avatar
 */

import { Sun, Moon, Bell, Search, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useEvents } from '../../context/EventContext';
import { currentUser } from '../../data/mockData';

export default function Navbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery } = useEvents();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-[#1a1a1a]">
      <div className="flex items-center justify-between h-full px-4 lg:px-6 relative">
        {/* Left side: Hamburger */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 items-center gap-2 bg-gray-100 dark:bg-[#0a0a0a] border border-transparent dark:border-[#222222] rounded-lg px-3 py-2 w-72 transition-all focus-within:w-96 focus-within:ring-2 focus-within:ring-indigo-500">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 outline-none w-full"
          />
        </div>

        {/* Right side: Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User Avatar */}
          <div className="flex items-center gap-3 ml-2 pl-2 border-l border-gray-200 dark:border-gray-700">
            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-white">
                {currentUser.name.charAt(0)}
              </span>
            </div>
            <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">
              {currentUser.name}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
