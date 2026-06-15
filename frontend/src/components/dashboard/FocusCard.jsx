/**
 * FocusCard.jsx
 * 
 * A simple task card for the "Today's Focus" section on the Dashboard.
 * Shows a task with a checkbox and title.
 */

import { motion } from 'framer-motion';
import { Circle, CheckCircle2 } from 'lucide-react';

export default function FocusCard({ task, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      whileHover={{ x: 4 }}
      className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all duration-300"
    >
      {/* Checkbox icon */}
      {task.completed ? (
        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
      ) : (
        <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600 shrink-0" />
      )}

      {/* Task title */}
      <span
        className={`text-sm ${
          task.completed
            ? 'line-through text-gray-400 dark:text-gray-500'
            : 'text-gray-700 dark:text-gray-300'
        }`}
      >
        {task.title}
      </span>
    </motion.div>
  );
}
