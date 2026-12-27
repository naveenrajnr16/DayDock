import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CalendarDays, MapPin, Clock } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import EventDetailsModal from '../components/events/EventDetailsModal';
import {
  formatDate,
  formatEnumLabel,
  formatRelativeDays,
  formatTime,
  getCategoryColor,
  getPriorityColor,
  getStatusColor,
} from '../utils/formatters';

const FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

export default function Events() {
  const { events, loading, searchQuery, setIsAddEventOpen } = useEvents();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events
      .filter((e) => {
        const matchesFilter =
          activeFilter === 'All' || e.status === activeFilter.toUpperCase();
        const matchesSearch =
          !query ||
          e.title.toLowerCase().includes(query) ||
          (e.location && e.location.toLowerCase().includes(query)) ||
          (e.description && e.description.toLowerCase().includes(query));
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
  }, [events, activeFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Events
          </h1>
          <p className="text-[14px] text-[#86868B] dark:text-[#98989D] mt-0.5 tabular-nums">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
          </p>
        </div>

        <button
          onClick={() => setIsAddEventOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[13.5px] font-medium px-4 py-2 shadow-[0_2px_8px_rgba(0,113,227,0.28)] transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          New Event
        </button>
      </div>

      {/* iOS-style Segmented Control */}
      <div className="max-w-full overflow-x-auto">
        <div className="inline-flex items-center p-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08] border border-black/[0.03] dark:border-white/[0.05] whitespace-nowrap">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                  : 'text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="event-filter-pill"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          );
        })}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] animate-pulse"
            />
          ))}
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] py-16 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <div className="w-12 h-12 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center mx-auto mb-3">
            <CalendarDays className="w-6 h-6 text-[#86868B] dark:text-[#98989D]" />
          </div>
          <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            No events found
          </p>
          <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-1">
            {searchQuery
              ? 'Try adjusting your search or filter.'
              : 'Create your first event to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="group rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-200 active:scale-[0.98] cursor-pointer flex flex-col h-full"
            >
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getCategoryColor(event.category)}`}>
                  {formatEnumLabel(event.category)}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityColor(event.priority)}`}>
                  {formatEnumLabel(event.priority)}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusColor(event.status)}`}>
                  {formatEnumLabel(event.status)}
                </span>
              </div>

              <h3 className="text-[15.5px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors line-clamp-1">
                {event.title}
              </h3>

              {event.description && (
                <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-1 line-clamp-2 leading-relaxed">
                  {event.description}
                </p>
              )}

              <div className="space-y-1.5 mt-3.5 text-[12.5px] text-[#6E6E73] dark:text-[#98989D]">
                <div className="flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {formatDate(event.startDateTime)} · {formatTime(event.startDateTime)}
                  </span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                )}
              </div>

              <div className="mt-auto pt-3.5 border-t border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#0071E3] dark:text-[#409CFF] tabular-nums">
                  {formatRelativeDays(event.startDateTime)}
                </span>
                <span className="text-[#86868B] dark:text-[#98989D] group-hover:text-[#1D1D1F] dark:group-hover:text-[#F5F5F7] transition-colors">
                  Details →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <EventDetailsModal
        event={events.find((e) => e.id === selectedEvent?.id) || selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
