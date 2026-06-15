import { motion } from 'framer-motion';
import { Circle, CheckCircle2, Trash2 } from 'lucide-react';
import { useEvents } from '../../context/EventContext';

export default function FocusCard({ task, index = 0 }) {
  const { toggleFocusTask, deleteFocusTask } = useEvents();

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      whileHover={{ x: 4 }}
      className="group flex items-center justify-between p-3 rounded-lg bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-[#1a1a1a] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all duration-300"
    >
      <div 
        className="flex items-center gap-3 cursor-pointer flex-1"
        onClick={() => toggleFocusTask(task.id)}
      >
        {/* Checkbox icon */}
        {task.completed ? (
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
        ) : (
          <Circle className="w-5 h-5 text-gray-300 dark:text-[#555555] shrink-0 group-hover:text-indigo-400 transition-colors" />
        )}

        {/* Task title */}
        <span
          className={`text-sm select-none transition-colors ${
            task.completed
              ? 'line-through text-gray-400 dark:text-[#555555]'
              : 'text-gray-700 dark:text-[#e0e0e0]'
          }`}
        >
          {task.title}
        </span>
      </div>

      {/* Delete button (shows on hover) */}
      <button
        onClick={() => deleteFocusTask(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-all"
        title="Delete task"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
