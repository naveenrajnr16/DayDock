import { useNavigate } from 'react-router-dom';
import { User, Mail, Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const displayName = user?.name || 'User';
  const displayEmail = user?.email || '—';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Profile
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
          Manage your account details and appearance preferences.
        </p>
      </div>

      {/* Account Header */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300/70 dark:border-zinc-700 flex items-center justify-center shrink-0">
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
            {initials}
          </span>
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 truncate">
            {displayName}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
            {displayEmail}
          </p>
        </div>
      </div>

      {/* Account Details */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
          Account Information
        </h3>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
              <User className="w-4 h-4" />
              Name
            </span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {displayName}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
              <Mail className="w-4 h-4" />
              Email
            </span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {displayEmail}
            </span>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
          Preferences
        </h3>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Appearance
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Switch between light and dark mode.
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-zinc-600" />
                Dark Mode
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sign out */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Session
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Sign out of your EventSphere account on this device.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </div>
  );
}
