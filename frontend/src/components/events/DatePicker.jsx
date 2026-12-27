import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { toDateKey } from '../../utils/formatters';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const SHORT_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 26 }, (_, i) => CURRENT_YEAR - 5 + i);

function parseDateValue(value) {
  if (!value) return new Date();
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return new Date();
  return new Date(y, m - 1, d);
}

function formatDisplayDate(value) {
  if (!value) return 'Select date';
  const d = parseDateValue(value);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrev - i;
    cells.push({
      day,
      isCurrentMonth: false,
      date: toDateKey(new Date(year, month - 1, day)),
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isCurrentMonth: true,
      date: toDateKey(new Date(year, month, d)),
    });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({
      day: d,
      isCurrentMonth: false,
      date: toDateKey(new Date(year, month + 1, d)),
    });
  }
  return cells;
}

/**
 * Custom Apple Liquid Glass interactive Calendar Date Picker.
 * Prevents manual invalid typing; displays e.g. "Dec 31, 2026" and emits "YYYY-MM-DD".
 */
export default function DatePicker({ value, onChange, minDate }) {
  const containerRef = useRef(null);
  const initialDate = parseDateValue(value);
  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    if (isOpen && value) {
      const parsed = parseDateValue(value);
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
  }, [isOpen, value]);

  useEffect(() => {
    if (!isOpen) return;
    function handleOutsideClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);
  const todayKey = toDateKey(new Date());

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelect = (dateKey) => {
    if (minDate && dateKey < minDate) return;
    onChange(dateKey);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full min-h-[44px] sm:min-h-[42px] px-3.5 py-2.5 text-[14px] rounded-xl flex items-center justify-between gap-2 text-left transition-all cursor-pointer tabular-nums border ${
          isOpen
            ? 'border-[#0071E3] dark:border-[#0A84FF] bg-white dark:bg-[#2C2C2E] ring-4 ring-[#0071E3]/15 dark:ring-[#0A84FF]/20'
            : 'border-transparent bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.09]'
        } text-[#1D1D1F] dark:text-[#F5F5F7]`}
      >
        <span className={value ? '' : 'text-[#86868B]'}>{formatDisplayDate(value)}</span>
        <CalendarDays className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="absolute left-0 z-[70] mt-2 w-[290px] max-w-[calc(100vw-3rem)] rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-2xl p-3.5 shadow-[0_16px_48px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            {/* Header with quick Month & Year selectors */}
            <div className="flex items-center justify-between gap-1.5 mb-3">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 rounded-full hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-[#6E6E73] dark:text-[#98989D] transition-colors cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1">
                <select
                  aria-label="Month"
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                  className="px-2 py-1 rounded-lg text-[12.5px] font-semibold bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] outline-none cursor-pointer"
                >
                  {MONTH_NAMES.map((m, idx) => (
                    <option key={m} value={idx} className="dark:bg-[#1C1C1E]">
                      {m}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Year"
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                  className="px-2 py-1 rounded-lg text-[12.5px] font-semibold tabular-nums bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] outline-none cursor-pointer"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y} className="dark:bg-[#1C1C1E]">
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-full hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-[#6E6E73] dark:text-[#98989D] transition-colors cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Day Labels */}
            <div className="grid grid-cols-7 mb-1">
              {SHORT_DAYS.map((d, i) => (
                <div
                  key={`${d}-${i}`}
                  className="text-center text-[10.5px] font-semibold text-[#86868B] dark:text-[#98989D] py-1"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Day Grid */}
            <div className="grid grid-cols-7 gap-0.5">
              {cells.map((cell, idx) => {
                const isSelected = cell.date === value;
                const isToday = cell.date === todayKey;
                const isDisabled = Boolean(minDate && cell.date < minDate);

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleSelect(cell.date)}
                    className={`h-8 w-full flex items-center justify-center rounded-full text-[12.5px] tabular-nums transition-all ${
                      isDisabled
                        ? 'opacity-30 cursor-not-allowed'
                        : 'cursor-pointer active:scale-[0.92]'
                    } ${
                      isSelected
                        ? 'bg-[#0071E3] dark:bg-[#0A84FF] text-white font-semibold'
                        : isToday
                          ? 'text-[#FF3B30] dark:text-[#FF453A] font-semibold bg-[#FF3B30]/10'
                          : cell.isCurrentMonth
                            ? 'text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.06] dark:hover:bg-white/[0.1]'
                            : 'text-[#C7C7CC] dark:text-[#48484A] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            {/* Quick Today Footer */}
            <div className="mt-2.5 pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex justify-end">
              <button
                type="button"
                onClick={() => handleSelect(todayKey)}
                className="text-[12px] font-medium text-[#0071E3] dark:text-[#409CFF] hover:opacity-80 px-2 py-1 rounded-lg cursor-pointer"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
