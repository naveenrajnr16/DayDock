import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Lock, Eye, EyeOff } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import EventDetailsModal from '../components/events/EventDetailsModal';
import {
  CATEGORY_DOT_COLORS,
  formatEnumLabel,
  formatTime,
  getCategoryColor,
  toDateKey,
} from '../utils/formatters';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const days = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      date: toDateKey(new Date(year, month - 1, daysInPrevMonth - i)),
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      day: d,
      isCurrentMonth: true,
      date: toDateKey(new Date(year, month, d)),
    });
  }
  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    days.push({
      day: d,
      isCurrentMonth: false,
      date: toDateKey(new Date(year, month + 1, d)),
    });
  }
  return days;
}

export default function CalendarPage() {
  const { events } = useEvents();
  const today = new Date();
  const todayString = toDateKey(today);

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(todayString);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [revealedIds, setRevealedIds] = useState(() => new Set());

  const toggleReveal = (id) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const calendarDays = useMemo(
    () => buildCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth],
  );

  const eventsByDate = useMemo(() => {
    const map = {};
    events.forEach((evt) => {
      if (!evt.startDateTime) return;
      const key = toDateKey(evt.startDateTime);
      if (!map[key]) map[key] = [];
      map[key].push(evt);
    });
    return map;
  }, [events]);

  const selectedEvents = (eventsByDate[selectedDate] || []).sort(
    (a, b) => new Date(a.startDateTime) - new Date(b.startDateTime),
  );

  const goToPrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const goToNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const goToToday = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
    setSelectedDate(todayString);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            {MONTH_NAMES[currentMonth]}{' '}
            <span className="font-normal text-[#86868B] dark:text-[#98989D] tabular-nums">
              {currentYear}
            </span>
          </h1>
        </div>

        <div className="inline-flex items-center gap-1.5">
          <button
            onClick={goToPrevMonth}
            className="p-2 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-all active:scale-[0.95] cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goToToday}
            className="px-4 py-1.5 text-[13px] font-medium rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-all active:scale-[0.97] cursor-pointer"
          >
            Today
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-all active:scale-[0.95] cursor-pointer"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Apple Calendar Grid + Frosted Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2 rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-3.5 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-7 mb-2">
            {DAY_LABELS.map((label) => (
              <div
                key={label}
                className="text-center text-[11px] font-semibold uppercase tracking-wide text-[#86868B] dark:text-[#98989D] py-2"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((dayObj, idx) => {
              const isToday = dayObj.date === todayString;
              const isSelected = dayObj.date === selectedDate;
              const dayEvents = eventsByDate[dayObj.date] || [];

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedDate(dayObj.date)}
                  className={`relative flex flex-col items-center justify-start py-1.5 sm:py-2.5 min-h-[48px] sm:min-h-[64px] lg:min-h-[72px] rounded-2xl transition-all active:scale-[0.94] cursor-pointer ${
                    isSelected && !isToday
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15'
                      : 'hover:bg-black/[0.035] dark:hover:bg-white/[0.05]'
                  } ${
                    !dayObj.isCurrentMonth
                      ? 'text-[#C7C7CC] dark:text-[#48484A]'
                      : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 flex items-center justify-center rounded-full text-[13px] tabular-nums transition-colors ${
                      isToday
                        ? 'bg-[#FF3B30] dark:bg-[#FF453A] text-white font-semibold shadow-[0_2px_6px_rgba(255,59,48,0.3)]'
                        : isSelected
                          ? 'text-[#0071E3] dark:text-[#409CFF] font-semibold'
                          : 'font-medium'
                    }`}
                  >
                    {dayObj.day}
                  </span>

                  {dayEvents.length > 0 && (
                    <div className="flex items-center gap-1 mt-1.5">
                      {dayEvents.slice(0, 3).map((evt) => (
                        <span
                          key={evt.id}
                          className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT_COLORS[evt.category] || 'bg-[#86868B]'}`}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-[9px] font-medium text-[#86868B] tabular-nums">
                          +{dayEvents.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frosted Selected Day Panel */}
        <aside className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/75 dark:bg-[#1C1C1E]/75 backdrop-blur-xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-fit">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF3B30] dark:text-[#FF453A] tabular-nums">
            {new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-US', {
              weekday: 'long',
            })}
          </p>
          <h2 className="text-[20px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5 tabular-nums">
            {new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
            })}
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDate}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="mt-5 space-y-2.5"
            >
              {selectedEvents.length === 0 ? (
                <p className="text-[13px] text-[#86868B] dark:text-[#98989D] py-10 text-center">
                  No events scheduled.
                </p>
              ) : (
                selectedEvents.map((evt) => {
                  const isMasked = Boolean(evt.isPrivate) && !revealedIds.has(evt.id);
                  return (
                    <div
                      key={evt.id}
                      onClick={() => setSelectedEvent(evt)}
                      className="w-full text-left p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-[#2C2C2E]/80 hover:bg-[#EBEBF0] dark:hover:bg-[#2C2C2E] transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${getCategoryColor(evt.category)}`}>
                            {formatEnumLabel(evt.category)}
                          </span>
                          {evt.isPrivate && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.1] dark:text-[#F5F5F7]">
                              <Lock className="w-2.5 h-2.5" />
                              Private
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11.5px] text-[#86868B] dark:text-[#98989D] tabular-nums">
                          <Clock className="w-3 h-3" />
                          {formatTime(evt.startDateTime)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {isMasked ? 'Private Event' : evt.title}
                        </p>
                        {evt.isPrivate && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleReveal(evt.id);
                            }}
                            className="p-1 rounded-full text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] shrink-0 cursor-pointer"
                            aria-label={isMasked ? 'Reveal private event' : 'Hide private event'}
                          >
                            {isMasked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>
                      {evt.location && (
                        <p className="flex items-center gap-1 text-[12px] text-[#86868B] dark:text-[#98989D] mt-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {isMasked ? 'Hidden location' : evt.location}
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>

      <EventDetailsModal
        event={events.find((e) => e.id === selectedEvent?.id) || selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
