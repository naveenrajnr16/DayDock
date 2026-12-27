import { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, CalendarDays } from 'lucide-react';
import {
  formatDate,
  formatEnumLabel,
  formatTime,
  getCategoryColor,
} from '../../utils/formatters';

export default function CountdownSlider({ events, onEventClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return events
      .filter((e) => e.status === 'UPCOMING' && new Date(e.startDateTime) >= now)
      .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime))
      .slice(0, 3);
  }, [events]);

  useEffect(() => {
    if (currentIndex >= upcomingEvents.length) {
      setCurrentIndex(0);
    }
  }, [upcomingEvents.length, currentIndex]);

  if (upcomingEvents.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Next Up
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            No upcoming events scheduled yet.
          </p>
        </div>
        <CalendarDays className="w-5 h-5 text-zinc-300 dark:text-zinc-600 shrink-0" />
      </div>
    );
  }

  const currentEvent = upcomingEvents[currentIndex];

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % upcomingEvents.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + upcomingEvents.length) % upcomingEvents.length);

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Next Up
          </span>
          <span
            className={`ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getCategoryColor(currentEvent.category)}`}
          >
            {formatEnumLabel(currentEvent.category)}
          </span>
        </div>

        {upcomingEvents.length > 1 && (
          <div className="flex items-center gap-1">
            <span className="text-[11px] text-zinc-400 mr-1 tabular-nums">
              {currentIndex + 1}/{upcomingEvents.length}
            </span>
            <button
              onClick={handlePrev}
              className="p-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Previous upcoming event"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Next upcoming event"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div
          className="min-w-0 cursor-pointer group"
          onClick={() => onEventClick?.(currentEvent)}
        >
          <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
            {currentEvent.title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              {formatDate(currentEvent.startDateTime)} · {formatTime(currentEvent.startDateTime)}
            </span>
            {currentEvent.location && (
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                {currentEvent.location}
              </span>
            )}
          </div>
        </div>

        <LiveCountdown targetDateTime={currentEvent.startDateTime} />
      </div>
    </div>
  );
}

function LiveCountdown({ targetDateTime }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calculate() {
      const diff = new Date(targetDateTime) - new Date();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [targetDateTime]);

  const segments = [
    { value: timeLeft.days, label: 'd' },
    { value: timeLeft.hours, label: 'h' },
    { value: timeLeft.minutes, label: 'm' },
    { value: timeLeft.seconds, label: 's' },
  ];

  return (
    <div className="flex items-center gap-2 shrink-0">
      {segments.map((seg) => (
        <div
          key={seg.label}
          className="min-w-[52px] rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-2.5 py-2 text-center"
        >
          <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
            {String(seg.value).padStart(2, '0')}
          </span>
          <span className="text-[11px] font-medium text-zinc-400 ml-0.5">{seg.label}</span>
        </div>
      ))}
    </div>
  );
}
