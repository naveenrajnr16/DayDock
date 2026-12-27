/**
 * Shared formatting helpers and badge styles matching backend enums:
 * Category: WORK, STUDY, PERSONAL, HEALTH, FINANCE, TRAVEL
 * Priority: LOW, MEDIUM, HIGH
 * Status:   UPCOMING, COMPLETED, CANCELLED
 */

export const CATEGORIES = ['WORK', 'STUDY', 'PERSONAL', 'HEALTH', 'FINANCE', 'TRAVEL'];
export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'];
export const STATUSES = ['UPCOMING', 'COMPLETED', 'CANCELLED'];

const CATEGORY_STYLES = {
  WORK: 'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20',
  STUDY: 'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20',
  PERSONAL: 'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20',
  HEALTH: 'bg-rose-50 text-rose-700 border-rose-200/70 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20',
  FINANCE: 'bg-violet-50 text-violet-700 border-violet-200/70 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-500/20',
  TRAVEL: 'bg-sky-50 text-sky-700 border-sky-200/70 dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-500/20',
};

const PRIORITY_STYLES = {
  HIGH: 'bg-rose-50 text-rose-700 border-rose-200/70 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20',
  MEDIUM: 'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20',
  LOW: 'bg-zinc-100 text-zinc-700 border-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
};

const STATUS_STYLES = {
  UPCOMING: 'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20',
  COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20',
  CANCELLED: 'bg-zinc-100 text-zinc-600 border-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700',
};

export const CATEGORY_DOT_COLORS = {
  WORK: 'bg-indigo-500',
  STUDY: 'bg-emerald-500',
  PERSONAL: 'bg-amber-500',
  HEALTH: 'bg-rose-500',
  FINANCE: 'bg-violet-500',
  TRAVEL: 'bg-sky-500',
};

export const CATEGORY_CHART_COLORS = {
  WORK: '#6366f1',
  STUDY: '#10b981',
  PERSONAL: '#f59e0b',
  HEALTH: '#f43f5e',
  FINANCE: '#8b5cf6',
  TRAVEL: '#0ea5e9',
};

export function getCategoryColor(category) {
  return CATEGORY_STYLES[category] || 'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700';
}

export function getPriorityColor(priority) {
  return PRIORITY_STYLES[priority] || PRIORITY_STYLES.LOW;
}

export function getStatusColor(status) {
  return STATUS_STYLES[status] || STATUS_STYLES.CANCELLED;
}

export function formatEnumLabel(value) {
  if (!value) return '';
  return value.charAt(0) + value.slice(1).toLowerCase();
}

/**
 * Formats a LocalDateTime ISO string (e.g. '2026-12-27T14:30:00') into a short date.
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  const normalized = dateString.includes('T') ? dateString : `${dateString}T00:00:00`;
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Formats a LocalDateTime ISO string into a readable time (e.g. '2:30 PM').
 */
export function formatTime(dateTimeString) {
  if (!dateTimeString) return '';
  const d = new Date(dateTimeString);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

/**
 * Returns local date key 'YYYY-MM-DD' from a Date or ISO string.
 */
export function toDateKey(input) {
  const d = input instanceof Date ? input : new Date(input.includes('T') ? input : `${input}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Formats a Date or ISO string for `<input type="datetime-local">`.
 */
export function toDateTimeLocalValue(dateTimeString) {
  if (!dateTimeString) return '';
  const d = new Date(dateTimeString);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Normalizes a `<input type="datetime-local">` value (`YYYY-MM-DDTHH:mm`)
 * into a Spring Boot LocalDateTime string (`YYYY-MM-DDTHH:mm:ss`).
 */
export function toBackendLocalDateTime(value) {
  if (!value) return null;
  if (value.length === 16) return `${value}:00`;
  return value.slice(0, 19);
}

/**
 * Calculates whole days remaining until a date or datetime string.
 */
export function getDaysRemaining(dateString) {
  if (!dateString) return 0;
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(dateString.includes('T') ? dateString : `${dateString}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  const targetStart = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  return Math.round((targetStart - todayStart) / (1000 * 60 * 60 * 24));
}

export function formatRelativeDays(dateString) {
  const days = getDaysRemaining(dateString);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days > 1) return `In ${days}d`;
  return `${Math.abs(days)}d ago`;
}

/**
 * Computes a clean progress percentage between start date and today/target
 * for goals that only carry startDate from the backend.
 */
export function getMilestoneElapsedInfo(startDate) {
  if (!startDate) return { label: 'Active', daysElapsed: 0, percent: 0 };
  const days = getDaysRemaining(startDate);
  if (days > 0) {
    return { label: `Starts in ${days}d`, daysElapsed: 0, percent: 15, status: 'Scheduled' };
  }
  const elapsed = Math.abs(days);
  if (elapsed === 0) {
    return { label: 'Started today', daysElapsed: 0, percent: 25, status: 'In Progress' };
  }
  // Smooth milestone horizon indicator over 30 days
  const percent = Math.min(100, Math.round((elapsed / 30) * 100));
  return {
    label: `Day ${elapsed}`,
    daysElapsed: elapsed,
    percent,
    status: elapsed >= 30 ? 'Ongoing' : 'In Progress',
  };
}
