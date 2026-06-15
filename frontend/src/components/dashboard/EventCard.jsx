/**
 * EventCard.jsx
 * 
 * Card component for displaying an upcoming event on the Dashboard.
 * Shows the event title, location, priority, and days remaining.
 */

import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import { getPriorityColor, getDaysRemaining } from '../../data/mockData';

export default function EventCard({ event, index = 0 }) {
  const daysLeft = getDaysRemaining(event.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Top: Title and Priority */}
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">
          {event.title}
        </h4>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ml-2 ${getPriorityColor(event.priority)}`}>
          {event.priority}
        </span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <MapPin className="w-3.5 h-3.5" />
        <span className="truncate">{event.location}</span>
      </div>

      {/* Bottom: Date and Days Left */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
        <span className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock className="w-3.5 h-3.5" />
          {event.date}
        </span>
        <span className={`text-xs font-medium ${daysLeft <= 3 ? 'text-red-500' : 'text-indigo-500'}`}>
          {daysLeft > 0 ? `${daysLeft} days left` : 'Today!'}
        </span>
      </div>
    </motion.div>
  );
}
