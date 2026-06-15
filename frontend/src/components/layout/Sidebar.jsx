/**
 * Sidebar.jsx
 * 
 * The main navigation sidebar for the application.
 * - Shows navigation links with icons
 * - Highlights the currently active page
 * - Collapses on mobile with a hamburger toggle
 * - Smooth animations with Framer Motion
 */

import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarDays,
  Target,
  Calendar,
  Clock,
  BarChart3,
  User,
  X,
  Sparkles,
} from 'lucide-react';

// Navigation items - easy to add or modify
const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/events', label: 'Events', icon: CalendarDays },
  { path: '/milestones', label: 'Milestones', icon: Target },
  { path: '/calendar', label: 'Calendar', icon: Calendar },
  { path: '/timeline', label: 'Timeline', icon: Clock },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay - dark background when sidebar is open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar container */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64
          bg-white dark:bg-black
          border-r border-gray-200 dark:border-[#1a1a1a]
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo / Brand */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-gray-200 dark:border-[#1a1a1a]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              EventSphere
            </span>
          </div>

          {/* Close button - only visible on mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-[#111111]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-[#0a0a0a] dark:text-[#00ff88]'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-[#888888] dark:hover:bg-[#111111] dark:hover:text-[#ffffff]'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-[#1a1a1a]">
          <p className="text-xs text-gray-400 dark:text-[#666666]">
            EventSphere v1.0
          </p>
        </div>
      </aside>
    </>
  );
}
