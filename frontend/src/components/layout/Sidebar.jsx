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
  PanelLeftClose,
  PanelLeftOpen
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

export default function Sidebar({ isOpen, onClose, isCollapsed, toggleCollapse }) {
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
          fixed top-0 left-0 z-50 h-full 
          bg-white dark:bg-black
          border-r border-gray-200 dark:border-[#1a1a1a]
          transition-all duration-300 ease-in-out
          flex flex-col
          ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-20 group hover:w-64' : 'lg:w-64'}
        `}
      >
        {/* Logo / Brand */}
        <div className={`flex items-center px-6 h-16 border-b border-gray-200 dark:border-[#1a1a1a] ${isCollapsed ? 'justify-center group-hover:justify-between px-0 group-hover:px-6' : 'justify-between'}`}>
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <div className="w-8 h-8 shrink-0 bg-indigo-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className={`text-lg font-bold text-gray-900 dark:text-white transition-opacity duration-200 ${isCollapsed ? 'opacity-0 lg:hidden group-hover:opacity-100 group-hover:block' : 'opacity-100'}`}>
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
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-[#0a0a0a] dark:text-[#00ff88]'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-[#888888] dark:hover:bg-[#111111] dark:hover:text-[#ffffff]'
                } ${isCollapsed ? 'justify-center group-hover:justify-start' : 'justify-start'}`
              }
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 hidden group-hover:opacity-100 group-hover:block' : 'opacity-100 block'}`}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Toggle */}
        <div className={`px-4 py-4 border-t border-gray-200 dark:border-[#1a1a1a] flex ${isCollapsed ? 'justify-center group-hover:justify-between items-center' : 'justify-between items-center'}`}>
          <div className={`transition-opacity duration-200 overflow-hidden whitespace-nowrap ${isCollapsed ? 'opacity-0 w-0 group-hover:opacity-100 group-hover:w-auto' : 'opacity-100 w-auto'}`}>
            <p className="text-xs text-gray-400 dark:text-[#666666]">
              EventSphere v1.0
            </p>
          </div>
          
          <button 
            onClick={toggleCollapse}
            className="hidden lg:flex p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-white dark:hover:bg-[#111111] transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <PanelLeftOpen className="w-5 h-5 shrink-0" /> : <PanelLeftClose className="w-5 h-5 shrink-0" />}
          </button>
        </div>
      </aside>
    </>
  );
}
