/**
 * Calendar.jsx
 *
 * A full-size monthly calendar page.
 * - Navigate months with Prev / Next buttons
 * - Click any day to see its events in a side panel
 * - Small colored dots mark dates that have events
 *
 * Key concepts used:
 *   useState  – track current month/year and selected date
 *   useMemo   – memoize the calendar grid so it only recalculates when the month changes
 *   Array helpers – build a 6×7 grid of day objects
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { getCategoryColor } from '../data/mockData';
import { useEvents } from '../context/EventContext';

// ─── Constants ───────────────────────────────────────────────────────────────
const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Map event categories to dot colors
const CATEGORY_DOT_COLORS = {
  WORK: 'bg-indigo-500',
  STUDY: 'bg-emerald-500',
  PERSONAL: 'bg-amber-500',
  HEALTH: 'bg-rose-500',
  FINANCE: 'bg-violet-500',
  TRAVEL: 'bg-cyan-500',
};

// ─── Helper: build an array of day-objects for the visible calendar grid ─────
function buildCalendarDays(year, month) {
  // First day of the month (0=Sun … 6=Sat)
  const firstDay = new Date(year, month, 1).getDay();
  // Number of days in the month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Number of days in the previous month (for leading filler cells)
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const days = [];

  // 1. Leading days from the PREVIOUS month
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      date: formatDate(year, month - 1, daysInPrevMonth - i),
    });
  }

  // 2. Days of the CURRENT month
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      day: d,
      isCurrentMonth: true,
      date: formatDate(year, month, d),
    });
  }

  // 3. Trailing days from the NEXT month (fill up to 42 cells = 6 rows)
  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    days.push({
      day: d,
      isCurrentMonth: false,
      date: formatDate(year, month + 1, d),
    });
  }

  return days;
}

/** Format a date to 'YYYY-MM-DD' (handles month overflow via Date constructor) */
function formatDate(year, month, day) {
  const d = new Date(year, month, day);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function CalendarPage() {
  const { events } = useEvents();
  const today = new Date();
  const todayString = formatDate(today.getFullYear(), today.getMonth(), today.getDate());

  // Current month / year being viewed
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // The date the user clicked on
  const [selectedDate, setSelectedDate] = useState(todayString);

  // Build the calendar grid whenever month/year changes
  const calendarDays = useMemo(
    () => buildCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth],
  );

  // Build a quick lookup: dateString → [events]
  const eventsByDate = useMemo(() => {
    const map = {};
    events.forEach((evt) => {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    });
    return map;
  }, []);

  // Events for the currently selected date
  const selectedEvents = eventsByDate[selectedDate] || [];

  // ─── Navigation handlers ─────────────────────────────────────────────────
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

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
            <CalendarIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calendar</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </p>
          </div>
        </div>

        {/* Month navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Today
          </button>
          <button
            onClick={goToPrevMonth}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Main content: calendar + event details ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar grid (takes 2/3 width on desktop) */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6">
          {/* Day-of-week headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAY_LABELS.map((label) => (
              <div
                key={label}
                className="text-center text-xs font-semibold text-gray-500 dark:text-gray-400 py-2"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Day cells – 6 rows × 7 cols */}
          <div className="grid grid-cols-7 gap-px bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
            {calendarDays.map((dayObj, idx) => {
              const isToday = dayObj.date === todayString;
              const isSelected = dayObj.date === selectedDate;
              const dayEvents = eventsByDate[dayObj.date] || [];

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDate(dayObj.date)}
                  className={`
                    relative flex flex-col items-center justify-start py-2 sm:py-3 min-h-[56px] sm:min-h-[72px]
                    bg-white dark:bg-gray-900 transition-colors
                    ${!dayObj.isCurrentMonth ? 'text-gray-300 dark:text-gray-600' : 'text-gray-700 dark:text-gray-300'}
                    ${isSelected ? 'ring-2 ring-indigo-500 ring-inset z-10' : ''}
                    hover:bg-gray-50 dark:hover:bg-gray-800
                  `}
                >
                  {/* Day number */}
                  <span
                    className={`
                      text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full
                      ${isToday ? 'bg-indigo-600 text-white' : ''}
                    `}
                  >
                    {dayObj.day}
                  </span>

                  {/* Event dots */}
                  {dayEvents.length > 0 && (
                    <div className="flex gap-0.5 mt-1">
                      {dayEvents.slice(0, 3).map((evt, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT_COLORS[evt.category] || 'bg-gray-400'}`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Selected-date event panel ────────────────────────────────── */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDate}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {selectedEvents.length === 0 ? (
                <p className="text-sm text-gray-400 dark:text-gray-500 py-8 text-center">
                  No events on this day
                </p>
              ) : (
                selectedEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      {/* Category badge */}
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${getCategoryColor(evt.category)}`}
                      >
                        {evt.category}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {evt.title}
                        </p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          <span>{evt.time}</span>
                        </div>
                        {evt.location && (
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                            {evt.location}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
