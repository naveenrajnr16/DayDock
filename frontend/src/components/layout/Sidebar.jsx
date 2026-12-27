import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarDays,
  Calendar,
  Target,
  User,
  LogOut,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/events', label: 'Events', icon: CalendarDays },
  { path: '/calendar', label: 'Calendar', icon: Calendar },
  { path: '/milestones', label: 'Milestones', icon: Target },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ isOpen, onClose, isCollapsed, toggleCollapse }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full flex flex-col
          bg-white/70 dark:bg-white/[0.04] backdrop-blur-2xl
          border-r border-black/[0.06] dark:border-white/[0.08]
          shadow-[inset_-1px_0_0_rgba(255,255,255,0.5)] dark:shadow-[inset_-1px_0_0_rgba(255,255,255,0.06)]
          transition-all duration-300 ease-out
          ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-[72px]' : 'lg:w-60'}
        `}
      >
        {/* Brand */}
        <div
          className={`flex items-center h-16 border-b border-black/[0.05] dark:border-white/[0.06] ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 shrink-0 rounded-[10px] bg-[#0071E3] dark:bg-[#0A84FF] flex items-center justify-center shadow-[0_2px_8px_rgba(0,113,227,0.3)]">
              <span className="text-[11px] font-bold text-white tracking-tight">ES</span>
            </div>
            {!isCollapsed && (
              <span className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
                EventSphere
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.05] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl text-[13.5px] font-medium transition-all duration-150 active:scale-[0.98] whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]/30 ${
                  isCollapsed ? 'justify-center p-2.5' : 'px-3.5 py-2'
                } ${
                  isActive
                    ? 'bg-black/[0.06] text-[#1D1D1F] dark:bg-white/10 dark:text-[#F5F5F7] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.035] dark:text-[#98989D] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.06]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#0071E3] dark:text-[#409CFF]' : ''
                    }`}
                    strokeWidth={1.85}
                  />
                  {!isCollapsed && <span>{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-3 border-t border-black/[0.05] dark:border-white/[0.06] space-y-1">
          <button
            onClick={handleLogout}
            title={isCollapsed ? 'Sign out' : undefined}
            className={`w-full flex items-center gap-3 rounded-xl text-[13.5px] font-medium text-[#6E6E73] hover:text-[#FF3B30] hover:bg-[#FF3B30]/[0.08] dark:text-[#98989D] dark:hover:text-[#FF453A] dark:hover:bg-[#FF453A]/10 transition-all active:scale-[0.98] cursor-pointer ${
              isCollapsed ? 'justify-center p-2.5' : 'px-3.5 py-2'
            }`}
          >
            <LogOut className="w-[18px] h-[18px] shrink-0" strokeWidth={1.85} />
            {!isCollapsed && <span>Sign Out</span>}
          </button>

          <button
            onClick={toggleCollapse}
            className={`hidden lg:flex w-full items-center gap-3 rounded-xl text-[12.5px] font-medium text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.04] dark:text-[#98989D] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.06] transition-all active:scale-[0.98] cursor-pointer ${
              isCollapsed ? 'justify-center p-2.5' : 'px-3.5 py-2'
            }`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-[17px] h-[17px] shrink-0" strokeWidth={1.85} />
            ) : (
              <>
                <PanelLeftClose className="w-[17px] h-[17px] shrink-0" strokeWidth={1.85} />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
