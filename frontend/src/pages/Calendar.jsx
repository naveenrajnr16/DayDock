import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Calendar
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            Today
          </button>
          <button
            onClick={goToPrevMonth}
            className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goToNextMonth}
            className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar + Day Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="grid grid-cols-7 mb-2">
            {DAY_LABELS.map((label) => (
              <div
                key={label}
                className="text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400 py-1.5"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-zinc-200 dark:bg-zinc-800 rounded-md overflow-hidden border border-zinc-200 dark:border-zinc-800">
            {calendarDays.map((dayObj, idx) => {
              const isToday = dayObj.date === todayString;
              const isSelected = dayObj.date === selectedDate;
              const dayEvents = eventsByDate[dayObj.date] || [];

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedDate(dayObj.date)}
                  className={`relative flex flex-col items-center justify-start py-2 sm:py-2.5 min-h-[54px] sm:min-h-[68px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/70 dark:bg-indigo-500/10'
                      : 'bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                  } ${
                    !dayObj.isCurrentMonth
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <span
                    className={`w-6 h-6 flex items-center justify-center rounded-full text-xs tabular-nums ${
                      isToday
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                        : isSelected
                          ? 'text-indigo-700 dark:text-indigo-300 font-semibold'
                          : 'font-medium'
                    }`}
                  >
                    {dayObj.day}
                  </span>

                  {dayEvents.length > 0 && (
                    <div className="flex items-center gap-0.5 mt-1.5">
                      {dayEvents.slice(0, 3).map((evt) => (
                        <span
                          key={evt.id}
                          className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT_COLORS[evt.category] || 'bg-zinc-400'}`}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-[9px] text-zinc-400 ml-0.5 tabular-nums">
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

        {/* Selected Day Side Panel */}
        <aside className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 h-fit">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 tabular-nums">
            {new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </p>

          <div className="mt-4 space-y-2.5">
            {selectedEvents.length === 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 py-8 text-center">
                No events on this day.
              </p>
            ) : (
              selectedEvents.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setSelectedEvent(evt)}
                  className="w-full text-left p-3 rounded-md border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${getCategoryColor(evt.category)}`}
                    >
                      {formatEnumLabel(evt.category)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                      <Clock className="w-3 h-3" />
                      {formatTime(evt.startDateTime)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {evt.title}
                  </p>
                  {evt.location && (
                    <p className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {evt.location}
                    </p>
                  )}
                </button>
              ))
            )}
          </div>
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
