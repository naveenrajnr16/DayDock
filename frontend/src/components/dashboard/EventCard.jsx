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
      className="group rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getCategoryColor(event.category)}`}
        >
          {formatEnumLabel(event.category)}
        </span>
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getPriorityColor(event.priority)}`}
        >
          {formatEnumLabel(event.priority)}
        </span>
      </div>

      <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
        {event.title}
      </h4>

      {event.location && (
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
          <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-xs">
        <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          {formatDate(event.startDateTime)} · {formatTime(event.startDateTime)}
        </span>
        <span className="font-medium text-zinc-600 dark:text-zinc-300 tabular-nums shrink-0">
          {formatRelativeDays(event.startDateTime)}
        </span>
      </div>
    </div>
  );
}
