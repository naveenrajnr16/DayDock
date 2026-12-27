import { useMemo } from 'react';
import { toDateKey } from '../../utils/formatters';

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function MiniCalendar({ events = [], onEventClick }) {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    return [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  }, [currentMonth, currentYear]);

  const eventsByDay = useMemo(() => {
    const map = new Map();
    events.forEach((event) => {
      if (!event.startDateTime) return;
      const d = new Date(event.startDateTime);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        const day = d.getDate();
        if (!map.has(day)) map.set(day, event);
      }
    });
    return map;
  }, [events, currentMonth, currentYear]);

  const monthName = new Date(currentYear, currentMonth).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const todayKey = toDateKey(today);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {monthName}
        </h3>
        <span className="text-[11px] text-zinc-400 tabular-nums">{todayKey}</span>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((label) => (
          <div
            key={label}
            className="text-center text-[11px] font-medium text-zinc-400 dark:text-zinc-500 py-1"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, idx) => {
          if (day === null) return <div key={`blank-${idx}`} className="h-8" />;

          const isToday = day === today.getDate();
          const dayEvent = eventsByDay.get(day);
          const hasEvent = Boolean(dayEvent);

          return (
            <button
              key={day}
              type="button"
              onClick={() => hasEvent && onEventClick?.(dayEvent)}
              className={`h-8 flex flex-col items-center justify-center rounded-md text-xs tabular-nums relative transition-colors ${
                isToday
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              } ${hasEvent ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {day}
              {hasEvent && !isToday && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-indigo-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
