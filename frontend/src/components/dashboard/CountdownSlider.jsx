import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Clock, CalendarDays, Lock, Eye, EyeOff } from 'lucide-react';
import {
  formatDate,
  formatEnumLabel,
  formatTime,
  getCategoryColor,
} from '../../utils/formatters';

export default function CountdownSlider({ events, onEventClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedIds, setRevealedIds] = useState(() => new Set());

  const toggleReveal = (id) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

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
      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.04] backdrop-blur-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#98989D]">
            Next Up
          </p>
          <p className="text-[15px] text-[#6E6E73] dark:text-[#98989D] mt-1">
            No upcoming events scheduled.
          </p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
          <CalendarDays className="w-5 h-5 text-[#86868B] dark:text-[#98989D]" />
        </div>
      </div>
    );
  }

  const currentEvent = upcomingEvents[currentIndex];
  const isMasked = Boolean(currentEvent.isPrivate) && !revealedIds.has(currentEvent.id);
  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % upcomingEvents.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + upcomingEvents.length) % upcomingEvents.length);

  return (
    <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.04] backdrop-blur-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
      <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] shrink-0" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#98989D] whitespace-nowrap shrink-0">
            Next Up
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${getCategoryColor(currentEvent.category)}`}>
            {formatEnumLabel(currentEvent.category)}
          </span>
          {currentEvent.isPrivate && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.1] dark:text-[#F5F5F7] whitespace-nowrap">
              <Lock className="w-3 h-3 shrink-0" />
              Private
            </span>
          )}
        </div>

        {upcomingEvents.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[12px] text-[#86868B] dark:text-[#98989D] tabular-nums whitespace-nowrap shrink-0">
              {currentIndex + 1} / {upcomingEvents.length}
            </span>
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-[#F5F5F7] transition-all active:scale-[0.95] cursor-pointer shrink-0"
              aria-label="Previous upcoming event"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-[#F5F5F7] transition-all active:scale-[0.95] cursor-pointer shrink-0"
              aria-label="Next upcoming event"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentEvent.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div
            className="min-w-0 cursor-pointer group"
            onClick={() => onEventClick?.(currentEvent)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <h3 className="text-[20px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors truncate">
                {isMasked ? 'Private Event' : currentEvent.title}
              </h3>
              {currentEvent.isPrivate && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleReveal(currentEvent.id);
                  }}
                  className="p-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] shrink-0 cursor-pointer"
                  aria-label={isMasked ? 'Reveal private event details' : 'Hide private event details'}
                >
                  {isMasked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1.5 text-[13px] text-[#86868B] dark:text-[#98989D]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {formatDate(currentEvent.startDateTime)} · {formatTime(currentEvent.startDateTime)}
              </span>
              {currentEvent.location && (
                <span className="inline-flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {isMasked ? 'Hidden location' : currentEvent.location}
                </span>
              )}
            </div>
          </div>

          <LiveCountdown targetDateTime={currentEvent.startDateTime} />
        </motion.div>
      </AnimatePresence>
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
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hrs' },
    { value: timeLeft.minutes, label: 'Min' },
    { value: timeLeft.seconds, label: 'Sec' },
  ];

  return (
    <div className="grid grid-cols-4 sm:flex items-center gap-2 shrink-0 w-full sm:w-auto">
      {segments.map((seg) => (
        <div
          key={seg.label}
          className="sm:min-w-[58px] rounded-2xl bg-[#F5F5F7] dark:bg-[#2C2C2E] px-2 py-2.5 text-center"
        >
          <p className="text-[18px] sm:text-[19px] leading-none font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
            {String(seg.value).padStart(2, '0')}
          </p>
          <p className="text-[10px] font-medium text-[#86868B] dark:text-[#98989D] mt-1 uppercase tracking-wide">
            {seg.label}
          </p>
        </div>
      ))}
    </div>
  );
}
