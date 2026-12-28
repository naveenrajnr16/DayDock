import { useState } from 'react';
import { MapPin, Clock, Lock, Eye, EyeOff, Bell } from 'lucide-react';
import {
  formatDate,
  formatEnumLabel,
  formatRelativeDays,
  formatTime,
  getCategoryColor,
  getPriorityColor,
} from '../../utils/formatters';

export default function EventCard({ event, onClick }) {
  const [revealed, setRevealed] = useState(false);
  const isMasked = Boolean(event.isPrivate) && !revealed;

  return (
    <div
      onClick={() => onClick?.(event)}
      className="group rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-200 active:scale-[0.98] cursor-pointer flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getCategoryColor(event.category)}`}>
            {formatEnumLabel(event.category)}
          </span>
          {event.isPrivate && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.1] dark:text-[#F5F5F7]">
              <Lock className="w-2.5 h-2.5" />
              Private
            </span>
          )}
          {event.reminderMinutesBefore != null && (
            <span
              title="Email reminder enabled"
              className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/15 dark:text-[#409CFF]"
            >
              <Bell className="w-3 h-3" />
            </span>
          )}
        </div>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityColor(event.priority)}`}>
          {formatEnumLabel(event.priority)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <h4 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors line-clamp-1">
          {isMasked ? 'Private Event' : event.title}
        </h4>
        {event.isPrivate && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed((prev) => !prev);
            }}
            className="p-1 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.05] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.08] shrink-0 cursor-pointer"
            aria-label={isMasked ? 'Reveal private event' : 'Hide private event'}
          >
            {isMasked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {event.location && (
        <div className="flex items-center gap-1.5 text-[12.5px] text-[#86868B] dark:text-[#98989D] mt-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{isMasked ? 'Hidden location' : event.location}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mt-auto pt-3.5 border-t border-black/[0.05] dark:border-white/[0.06] text-[12px]">
        <span className="inline-flex items-center gap-1.5 text-[#86868B] dark:text-[#98989D] tabular-nums">
          <Clock className="w-3.5 h-3.5" />
          {formatDate(event.startDateTime)} · {formatTime(event.startDateTime)}
        </span>
        <span className="font-semibold text-[#0071E3] dark:text-[#409CFF] tabular-nums shrink-0">
          {formatRelativeDays(event.startDateTime)}
        </span>
      </div>
    </div>
  );
}
