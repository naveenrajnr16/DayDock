import { MapPin, Clock } from 'lucide-react';
import {
  formatDate,
  formatEnumLabel,
  formatRelativeDays,
  formatTime,
  getCategoryColor,
  getPriorityColor,
} from '../../utils/formatters';

export default function EventCard({ event, onClick }) {
  return (
    <div
      onClick={() => onClick?.(event)}
      className="group rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-200 active:scale-[0.98] cursor-pointer flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getCategoryColor(event.category)}`}>
          {formatEnumLabel(event.category)}
        </span>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityColor(event.priority)}`}>
          {formatEnumLabel(event.priority)}
        </span>
      </div>

      <h4 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors line-clamp-1">
        {event.title}
      </h4>

      {event.location && (
        <div className="flex items-center gap-1.5 text-[12.5px] text-[#86868B] dark:text-[#98989D] mt-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{event.location}</span>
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
