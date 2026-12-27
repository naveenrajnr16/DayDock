import { useMemo } from 'react';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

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

  return (
    <div className="w-full">
      <h3 className="text-[14px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
        {monthName}
      </h3>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((label, i) => (
          <div
            key={`${label}-${i}`}
            className="text-center text-[11px] font-semibold text-[#86868B] dark:text-[#98989D] py-1"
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
              className={`h-8 flex flex-col items-center justify-center rounded-full text-[12.5px] tabular-nums relative transition-all active:scale-[0.94] ${
                isToday
                  ? 'bg-[#FF3B30] dark:bg-[#FF453A] text-white font-semibold shadow-[0_2px_6px_rgba(255,59,48,0.3)]'
                  : 'text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              } ${hasEvent ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {day}
              {hasEvent && !isToday && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#0071E3] dark:bg-[#0A84FF]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
