/**
 * Profile.jsx
 *
 * Clean, premium profile page for EventSphere.
 * - Centered max-w-2xl layout.
 * - Profile header with large avatar and name/email/role.
 * - Info section with details (Full Name, Email, Joined Date, Role) and clean icons.
 * - Theme Preference section allowing the user to toggle between Light and Dark mode.
 * - Framer motion entrance animations.
 */

import { motion } from 'framer-motion';
import { User, Mail, CalendarDays, Briefcase, Sun, Moon } from 'lucide-react';
import { currentUser } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const { theme, toggleTheme, isDark } = useTheme();

  // Format the joined date nicely
  const formattedJoinedDate = new Date(currentUser.joinedDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* ── Page Header ── */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
          <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your personal profile and settings
          </p>
        </div>
      </div>

      {/* ── Profile Header Card ── */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col items-center text-center space-y-4">
        <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center text-white text-3xl font-semibold shadow-md">
          {currentUser.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {currentUser.fullName}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {currentUser.role}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            {currentUser.email}
          </p>
        </div>
      </div>

      {/* ── Info Section Card ── */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          Personal Information
        </h3>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {/* Full Name */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {currentUser.fullName}
            </span>
          </div>

          {/* Email */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Email Address</span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {currentUser.email}
            </span>
          </div>

          {/* Joined Date */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <CalendarDays className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Joined Date</span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {formattedJoinedDate}
            </span>
          </div>

          {/* Role */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {currentUser.role}
            </span>
          </div>
        </div>
      </div>

      {/* ── Theme Preference Section ── */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          Preferences
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Appearance</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Customize how EventSphere looks on your device
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
