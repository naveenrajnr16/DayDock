/**
 * Events.jsx
 *
 * Full events management page for EventSphere.
 * - "My Events" header with an "Add Event" button
 * - Filter tabs: All, Upcoming, Completed, Cancelled
 * - Responsive card grid (1→2→3 columns)
 * - Each card shows title, date/time, location, category, priority, status, days remaining
 * - Staggered framer-motion entrance animations
 * - Light and dark mode support
 *
 * All data comes from mockData.js — no API calls yet.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CalendarDays, MapPin, Clock } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import AddEventModal from '../components/events/AddEventModal';
import EventDetailsModal from '../components/events/EventDetailsModal';
import {
  getPriorityColor,
  getStatusColor,
  getCategoryColor,
  getDaysRemaining,
} from '../data/mockData';

// ── Filter tab options ───────────────────────────────────
const FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

// ── Framer Motion variants for staggered card entrance ──
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function Events() {
  const { events, searchQuery } = useEvents();
  const [activeFilter, setActiveFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Filter events by tab AND by search query
  const filteredEvents = events.filter((e) => {
    const matchesFilter = activeFilter === 'All' || e.status === activeFilter.toUpperCase();
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.location && e.location.toLowerCase().includes(searchQuery.toLowerCase()));
      
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Events
        </h1>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors cursor-pointer shadow-sm hover:shadow-md"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </button>
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeFilter === filter
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* ── Event cards grid ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        // Re-animate when the filter changes by using it as the key
        key={`${activeFilter}-${searchQuery}`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {filteredEvents.map((event) => {
          const daysLeft = getDaysRemaining(event.date);

          return (
            <motion.div
              key={event.id}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedEvent(event)}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-500 flex flex-col h-full"
            >
              {/* Title */}
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-3">
                {event.title}
              </h3>

              {/* Date & time */}
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                <CalendarDays className="w-4 h-4 shrink-0" />
                <span>{event.date}</span>
                {event.time && (
                  <>
                    <Clock className="w-4 h-4 shrink-0 ml-2" />
                    <span>{event.time}</span>
                  </>
                )}
              </div>

              {/* Location */}
              {event.location && (
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{event.location}</span>
                </div>
              )}

              {/* Badges row */}
              <div className="flex flex-wrap gap-2 mb-4 mt-auto pt-4">
                {/* Category badge */}
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}
                >
                  {event.category}
                </span>
                {/* Priority badge */}
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(event.priority)}`}
                >
                  {event.priority}
                </span>
                {/* Status badge */}
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}
                >
                  {event.status}
                </span>
              </div>

              {/* Days remaining */}
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {daysLeft > 0
                  ? `${daysLeft} day${daysLeft === 1 ? '' : 's'} remaining`
                  : daysLeft === 0
                    ? 'Today'
                    : `${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? '' : 's'} ago`}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Empty state */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <CalendarDays className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No events found.</p>
        </div>
      )}

      {/* Modals */}
      <AddEventModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <EventDetailsModal 
        event={events.find(e => e.id === selectedEvent?.id) || selectedEvent} 
        isOpen={!!selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
}
