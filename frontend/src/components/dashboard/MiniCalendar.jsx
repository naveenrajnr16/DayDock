/**
 * MiniCalendar.jsx
 * 
 * A compact monthly calendar widget for the Dashboard.
 * Shows the current month with dots on days that have events.
 */

import { useMemo } from 'react';
import { useEvents } from '../../context/EventContext';

export default function MiniCalendar({ onEventClick }) {
  const { events } = useEvents();
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // Generate array of day numbers for the current month
  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Create empty slots for days before the 1st
    const blanks = Array(firstDay).fill(null);
    // Create day numbers
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return [...blanks, ...days];
  }, [currentMonth, currentYear]);

  // Find which days have events this month
  const eventDays = useMemo(() => {
    const dayMap = new Map();
    events.forEach((event) => {
      const eventDate = new Date(event.date);
      if (eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear) {
        dayMap.set(eventDate.getDate(), event); // Store the first event found for that day
      }
    });
    return dayMap;
  }, [events, currentMonth, currentYear]);

  // Month names for the header
  const monthName = new Date(currentYear, currentMonth).toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  });

  // Day labels
  const dayLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="w-full">
      {/* Month header */}
      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
        {monthName}
      </h4>

      {/* Day labels row */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {dayLabels.map((label) => (
          <div key={label} className="text-center text-xs text-gray-400 font-medium py-1">
            {label}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, idx) => {
          if (day === null) {
            // Empty cell for padding
            return <div key={`blank-${idx}`} className="h-8" />;
          }

          const isToday = day === today.getDate();
          const hasEvent = eventDays.has(day);
          const dayEvent = eventDays.get(day);

          return (
            <div
              key={day}
              onClick={() => {
                if (hasEvent && onEventClick) {
                  onEventClick(dayEvent);
                }
              }}
              className={`
                h-8 flex flex-col items-center justify-center rounded-lg text-xs relative transition-colors
                ${isToday
                  ? 'bg-indigo-500 text-white font-bold'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#111111]'
                }
                ${hasEvent ? 'cursor-pointer hover:ring-2 hover:ring-indigo-500/50' : ''}
              `}
            >
              {day}
              {/* Event dot */}
              {hasEvent && !isToday && (
                <div className="absolute bottom-0.5 w-1 h-1 rounded-full bg-indigo-500" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
