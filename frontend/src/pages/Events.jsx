import { useMemo, useState } from 'react';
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Events
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
          </p>
        </div>

        <button
          onClick={() => setIsAddEventOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3.5 py-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Event
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-800 py-16 text-center">
          <CalendarDays className="w-8 h-8 mx-auto mb-2.5 text-zinc-400" />
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            No events found
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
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
              className="group rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer flex flex-col h-full"
            >
              <div className="flex flex-wrap gap-1.5 mb-3">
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
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getStatusColor(event.status)}`}
                >
                  {formatEnumLabel(event.status)}
                </span>
              </div>

              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                {event.title}
              </h3>

              {event.description && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {event.description}
                </p>
              )}

              <div className="space-y-1.5 mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>
                    {formatDate(event.startDateTime)} · {formatTime(event.startDateTime)}
                  </span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                )}
              </div>

              <div className="mt-auto pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="tabular-nums">
                  {formatRelativeDays(event.startDateTime)}
                </span>
                <span className="text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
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
