import { useState } from 'react';
import { Sun, Moon, Search, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useEvents } from '../../context/EventContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery, setIsAddEventOpen } = useEvents();
  const { user } = useAuth();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/70 dark:bg-white/[0.04] backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
      <div className="flex items-center justify-between gap-2 sm:gap-4 h-full px-3.5 sm:px-5 lg:px-8">
        {mobileSearchOpen ? (
          <div className="flex items-center gap-2 w-full sm:hidden">
            <div className="flex items-center gap-2 flex-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.08] px-3 py-2">
              <Search className="w-4 h-4 text-[#86868B] shrink-0" strokeWidth={1.85} />
              <input
                type="text"
                autoFocus
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] outline-none w-full"
              />
            </div>
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="p-2 rounded-full text-[#6E6E73] dark:text-[#98989D] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <>
            {/* Left: Brand logo on mobile/tablet (< lg) + Search on sm+ */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Link
                to="/dashboard"
                className="lg:hidden flex items-center gap-2 shrink-0"
              >
                <img
                  src="/logo.png"
                  alt="DayDock"
                  className="w-7 h-7 rounded-lg border border-black/10 dark:border-white/15 overflow-hidden object-cover"
                />
                <span className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
                  DayDock
                </span>
              </Link>

              {/* Desktop / Tablet Search */}
              <div className="hidden sm:flex items-center gap-2 w-full max-w-sm rounded-xl bg-black/[0.045] dark:bg-white/[0.07] px-3 py-2 focus-within:bg-white dark:focus-within:bg-[#1C1C1E] focus-within:ring-2 focus-within:ring-[#0071E3]/30 dark:focus-within:ring-[#0A84FF]/40 focus-within:shadow-[0_2px_12px_rgba(0,0,0,0.05)] transition-all">
                <Search className="w-4 h-4 text-[#86868B] dark:text-[#98989D] shrink-0" strokeWidth={1.85} />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-[13.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] dark:placeholder:text-[#98989D] outline-none w-full"
                />
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                onClick={() => setMobileSearchOpen(true)}
                className="sm:hidden p-2 rounded-full text-[#6E6E73] dark:text-[#98989D] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center justify-center cursor-pointer"
                aria-label="Search events"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.85} />
              </button>

              <button
                onClick={() => setIsAddEventOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[13px] font-medium h-8 sm:h-9 px-2.5 sm:px-4 shadow-[0_2px_8px_rgba(0,113,227,0.28)] transition-all active:scale-[0.98] cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.2} />
                <span className="hidden sm:inline">New Event</span>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.05] dark:text-[#98989D] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.08] transition-all active:scale-[0.95] cursor-pointer"
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-[18px] h-[18px]" strokeWidth={1.85} />
                ) : (
                  <Moon className="w-[18px] h-[18px]" strokeWidth={1.85} />
                )}
              </button>

              <Link
                to="/profile"
                className="rounded-full p-0.5 hover:ring-2 hover:ring-[#0071E3]/25 dark:hover:ring-[#0A84FF]/35 transition-all active:scale-[0.96]"
                title={user?.name || 'Profile'}
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-b from-[#E8E8ED] to-[#D2D2D7] dark:from-[#3A3A3C] dark:to-[#2C2C2E] flex items-center justify-center border border-black/[0.05] dark:border-white/[0.08]">
                  <span className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {initials}
                  </span>
                </div>
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
