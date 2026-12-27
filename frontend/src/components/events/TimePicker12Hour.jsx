/**
 * Apple-styled 12-hour Time Picker (Hour 1-12, Minute 00-59, AM/PM toggle).
 * Works cleanly with Spring Boot LocalDateTime by converting to/from 24-hour format.
 */

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

/**
 * Extracts { hour: 1..12, minute: '00'..'59', period: 'AM'|'PM' } from an ISO/LocalDateTime string.
 */
export function parseTime12Hour(dateTimeString, fallbackHour24 = 10) {
  let hours24 = fallbackHour24;
  let minutes = 0;

  if (dateTimeString) {
    const d = new Date(dateTimeString);
    if (!Number.isNaN(d.getTime())) {
      hours24 = d.getHours();
      minutes = d.getMinutes();
    }
  }

  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hour = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return {
    hour,
    minute: String(minutes).padStart(2, '0'),
    period,
  };
}

/**
 * Converts a YYYY-MM-DD date string and 12-hour time object
 * into a Spring Boot LocalDateTime string (`YYYY-MM-DDTHH:mm:00`).
 */
export function toLocalDateTimeFrom12Hour(dateStr, { hour, minute, period }) {
  if (!dateStr) return null;
  let h = Number(hour);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  const hh = String(h).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  return `${dateStr}T${hh}:${mm}:00`;
}

export default function TimePicker12Hour({ value, onChange }) {
  const selectClass =
    'px-2.5 py-2 text-[13.5px] tabular-nums rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all cursor-pointer';

  return (
    <div className="flex items-center gap-1.5">
      <select
        aria-label="Hour"
        value={value.hour}
        onChange={(e) => onChange({ ...value, hour: Number(e.target.value) })}
        className={selectClass}
      >
        {HOURS.map((h) => (
          <option key={h} value={h} className="dark:bg-[#1C1C1E]">
            {String(h).padStart(2, '0')}
          </option>
        ))}
      </select>

      <span className="text-sm font-semibold text-[#86868B] dark:text-[#98989D]">:</span>

      <select
        aria-label="Minute"
        value={value.minute}
        onChange={(e) => onChange({ ...value, minute: e.target.value })}
        className={selectClass}
      >
        {MINUTES.map((m) => (
          <option key={m} value={m} className="dark:bg-[#1C1C1E]">
            {m}
          </option>
        ))}
      </select>

      <div className="ml-auto inline-flex p-0.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.08]">
        {['AM', 'PM'].map((p) => {
          const active = value.period === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onChange({ ...value, period: p })}
              className={`px-2.5 py-1.5 rounded-[9px] text-[12px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_3px_rgba(0,0,0,0.1)]'
                  : 'text-[#86868B] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>
    </div>
  );
}
