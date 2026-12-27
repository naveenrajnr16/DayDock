import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Calendar, Target, User } from 'lucide-react';

const tabItems = [
  { path: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { path: '/events', label: 'Events', icon: CalendarDays },
  { path: '/calendar', label: 'Calendar', icon: Calendar },
  { path: '/milestones', label: 'Goals', icon: Target },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-2 pb-[env(safe-area-inset-bottom)] bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-2xl border-t border-black/[0.06] dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="flex items-center justify-around">
        {tabItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 min-h-[52px] min-w-[56px] px-2 py-1.5 rounded-xl text-[10.5px] font-medium transition-colors active:scale-[0.94] ${
                isActive
                  ? 'text-[#0071E3] dark:text-[#409CFF]'
                  : 'text-[#86868B] dark:text-[#98989D]'
              }`
            }
          >
            <item.icon className="w-5 h-5" strokeWidth={1.85} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
