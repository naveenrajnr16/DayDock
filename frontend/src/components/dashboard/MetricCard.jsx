/**
 * MetricCard.jsx
 * 
 * A reusable card component for displaying a single metric/stat.
 * Used on the Dashboard to show counts like "Upcoming Events", "Milestones", etc.
 * 
 * Props:
 *   - title: Label text (e.g., "Upcoming Events")
 *   - value: Number to display (e.g., 8)
 *   - icon: Lucide icon component
 *   - color: Tailwind color class for the icon background
 */

import { motion } from 'framer-motion';

export default function MetricCard({ title, value, icon: Icon, color = 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        {/* Text content */}
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        </div>

        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
}
