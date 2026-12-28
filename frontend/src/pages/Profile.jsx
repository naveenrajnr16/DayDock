import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Sun, Moon, LogOut, Eye, EyeOff, Loader2, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

function PasswordInput({ id, label, value, onChange, placeholder, autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 text-[14px] rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] dark:placeholder:text-[#98989D] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const displayName = user?.name || 'User';
  const displayEmail = user?.email || '—';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Edit Username state
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [savingName, setSavingName] = useState(false);

  // Change Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSaveName = async (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      toast.error('Username cannot be empty.');
      return;
    }
    if (trimmed === user?.name) return;

    setSavingName(true);
    try {
      const updated = await api.updateProfile({ name: trimmed });
      updateUser({ name: updated?.name || trimmed });
      setNameInput(updated?.name || trimmed);
      toast.success('Username updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingName(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully');
    } catch (err) {
      setPasswordError(err.message);
      toast.error(err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const hasNameChanged = nameInput.trim() && nameInput.trim() !== user?.name;

  return (
    <div className="max-w-2xl space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-[26px] sm:text-[28px] lg:text-[32px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
          Profile
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-[#86868B] dark:text-[#98989D] mt-0.5">
          Manage your account, security, and appearance.
        </p>
      </div>

      {/* Account Header */}
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex items-center gap-3.5 sm:gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#E8E8ED] to-[#D2D2D7] dark:from-[#3A3A3C] dark:to-[#2C2C2E] flex items-center justify-center border border-black/[0.05] dark:border-white/[0.08] shrink-0">
          <span className="text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            {initials}
          </span>
        </div>
        <div className="min-w-0">
          <h2 className="text-[18px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {displayName}
          </h2>
          <p className="text-[13.5px] text-[#86868B] dark:text-[#98989D] truncate">
            {displayEmail}
          </p>
        </div>
      </div>

      {/* Edit Username & Locked Email */}
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] space-y-4 sm:space-y-5">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#98989D]">
          Account Information
        </h3>

        <form onSubmit={handleSaveName} className="space-y-2">
          <label
            htmlFor="profile-username"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D]"
          >
            <User className="w-3.5 h-3.5" />
            Username
          </label>
          <div className="flex items-center gap-2">
            <input
              id="profile-username"
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your display name"
              className="flex-1 min-w-0 min-h-[42px] px-3.5 py-2 text-[14px] rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all"
            />
            <button
              type="submit"
              disabled={!hasNameChanged || savingName}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[13px] font-medium shadow-[0_2px_8px_rgba(0,113,227,0.25)] disabled:opacity-40 disabled:shadow-none transition-all active:scale-[0.98] cursor-pointer shrink-0"
            >
              {savingName ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Check className="w-3.5 h-3.5" />
              )}
              Save
            </button>
          </div>
        </form>

        {/* Locked Email Field */}
        <div className="space-y-1.5 pt-2 border-t border-black/[0.05] dark:border-white/[0.06]">
          <label
            htmlFor="profile-email"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D]"
          >
            <Mail className="w-3.5 h-3.5" />
            Email Address
          </label>
          <div className="relative">
            <input
              id="profile-email"
              type="email"
              value={displayEmail}
              disabled
              readOnly
              className="w-full min-h-[44px] pl-3.5 pr-10 py-2.5 text-[14px] rounded-xl bg-black/[0.03] dark:bg-white/[0.04] text-[#86868B] dark:text-[#98989D] border border-black/[0.05] dark:border-white/[0.06] cursor-not-allowed"
            />
            <Lock className="w-4 h-4 text-[#86868B] dark:text-[#98989D] absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <p className="text-[11.5px] text-[#86868B] dark:text-[#98989D]">
            Your email address is locked and cannot be changed.
          </p>
        </div>
      </div>

      {/* Change Password */}
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] space-y-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#98989D]">
          Change Password
        </h3>

        <form onSubmit={handleChangePassword} className="space-y-4">
          {passwordError && (
            <div className="rounded-2xl bg-[#FF3B30]/10 dark:bg-[#FF453A]/15 px-3.5 py-2.5 text-[12.5px] font-medium text-[#D70015] dark:text-[#FF6961]">
              {passwordError}
            </div>
          )}

          <PasswordInput
            id="current-password"
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            autoComplete="current-password"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PasswordInput
              id="new-password"
              label="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
            <PasswordInput
              id="confirm-password"
              label="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat new password"
              autoComplete="new-password"
            />
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[13.5px] font-medium shadow-[0_2px_8px_rgba(0,113,227,0.25)] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
            >
              {savingPassword && <Loader2 className="w-4 h-4 animate-spin" />}
              {savingPassword ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>

      {/* Appearance */}
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Appearance
          </p>
          <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-0.5">
            Switch between light and dark mode.
          </p>
        </div>
        <button
          onClick={toggleTheme}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition-all active:scale-[0.97] cursor-pointer"
        >
          {isDark ? (
            <>
              <Sun className="w-4 h-4 text-[#FF9F0A]" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-[#0071E3]" />
              Dark Mode
            </>
          )}
        </button>
      </div>

      {/* Session */}
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Session
          </p>
          <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-0.5">
            Sign out of DayDock on this device.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#FF3B30]/10 hover:bg-[#FF3B30]/18 dark:bg-[#FF453A]/15 dark:hover:bg-[#FF453A]/25 text-[13px] font-medium text-[#D70015] dark:text-[#FF6961] transition-all active:scale-[0.97] cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
