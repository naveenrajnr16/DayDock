/**
 * Shared formatting helpers and Apple system tint badge styles matching backend enums:
 * Category: WORK, STUDY, PERSONAL, HEALTH, FINANCE, TRAVEL
 * Priority: LOW, MEDIUM, HIGH
 * Status:   UPCOMING, COMPLETED, CANCELLED
 */

export const CATEGORIES = ['WORK', 'STUDY', 'PERSONAL', 'HEALTH', 'FINANCE', 'TRAVEL'];
export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'];
export const STATUSES = ['UPCOMING', 'COMPLETED', 'CANCELLED'];

// Apple system translucent tints with vibrant matching text
const CATEGORY_STYLES = {
  WORK: 'bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/15 dark:text-[#409CFF]',
  STUDY: 'bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/15 dark:text-[#30D158]',
  PERSONAL: 'bg-[#FF9500]/12 text-[#C96B00] dark:bg-[#FF9F0A]/15 dark:text-[#FF9F0A]',
  HEALTH: 'bg-[#FF3B30]/10 text-[#D70015] dark:bg-[#FF453A]/15 dark:text-[#FF6961]',
  FINANCE: 'bg-[#AF52DE]/12 text-[#8944AB] dark:bg-[#BF5AF2]/15 dark:text-[#DA8FFF]',
  TRAVEL: 'bg-[#5AC8FA]/15 text-[#0071A4] dark:bg-[#64D2FF]/15 dark:text-[#64D2FF]',
};

const PRIORITY_STYLES = {
  HIGH: 'bg-[#FF3B30]/10 text-[#D70015] dark:bg-[#FF453A]/15 dark:text-[#FF6961]',
  MEDIUM: 'bg-[#FF9500]/12 text-[#C96B00] dark:bg-[#FF9F0A]/15 dark:text-[#FF9F0A]',
  LOW: 'bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#AEAEB2]',
};

const STATUS_STYLES = {
  UPCOMING: 'bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/15 dark:text-[#409CFF]',
  COMPLETED: 'bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/15 dark:text-[#30D158]',
  CANCELLED: 'bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#98989D]',
};

export const CATEGORY_DOT_COLORS = {
  WORK: 'bg-[#0071E3] dark:bg-[#0A84FF]',
  STUDY: 'bg-[#34C759] dark:bg-[#30D158]',
  PERSONAL: 'bg-[#FF9500] dark:bg-[#FF9F0A]',
  HEALTH: 'bg-[#FF3B30] dark:bg-[#FF453A]',
  FINANCE: 'bg-[#AF52DE] dark:bg-[#BF5AF2]',
  TRAVEL: 'bg-[#32ADE6] dark:bg-[#64D2FF]',
};

export const CATEGORY_CHART_COLORS = {
  WORK: '#0071E3',
  STUDY: '#34C759',
  PERSONAL: '#FF9500',
  HEALTH: '#FF3B30',
  FINANCE: '#AF52DE',
  TRAVEL: '#32ADE6',
};

export function getCategoryColor(category) {
  return CATEGORY_STYLES[category] || 'bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#98989D]';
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

export function formatDate(dateString) {
  if (!dateString) return '—';
  const normalized = dateString.includes('T') ? dateString : `${dateString}T00:00:00`;
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(dateTimeString) {
  if (!dateTimeString) return '';
  const d = new Date(dateTimeString);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function toDateKey(input) {
  const d = input instanceof Date ? input : new Date(input.includes('T') ? input : `${input}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function toDateTimeLocalValue(dateTimeString) {
  if (!dateTimeString) return '';
  const d = new Date(dateTimeString);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function toBackendLocalDateTime(value) {
  if (!value) return null;
  if (value.length === 16) return `${value}:00`;
  return value.slice(0, 19);
}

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
