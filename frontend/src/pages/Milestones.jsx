/**
 * Milestones.jsx
 *
 * Milestones tracking page for EventSphere.
 * - "Milestones" header with Target icon
 * - Full-width stacked card list
 * - Each card: title, description, category badge, progress bar,
 *   target date, days remaining, and completion status
 * - Staggered framer-motion entrance animation
 * - Light and dark mode support
 *
 * All data comes from mockData.js.
 */

import { motion } from 'framer-motion';
import { Target, CalendarDays, CheckCircle2 } from 'lucide-react';
import {
  milestones,
  getCategoryColor,
  getDaysRemaining,
} from '../data/mockData';

// ── Framer Motion variants for staggered entrance ───────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function Milestones() {
  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950">
          <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Milestones
        </h1>
      </div>

      {/* ── Milestone cards (stacked list) ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {milestones.map((milestone) => {
          const daysLeft = getDaysRemaining(milestone.targetDate);

          return (
            <motion.div
              key={milestone.id}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Top row: title + status */}
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {milestone.title}
                </h3>

                {/* Completion status */}
                {milestone.completed ? (
                  <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </span>
                ) : (
                  <span className="text-sm font-medium text-amber-600 dark:text-amber-400 shrink-0">
                    In Progress
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {milestone.description}
              </p>

              {/* Category badge */}
              <div className="mb-4">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(milestone.category)}`}
                >
                  {milestone.category}
                </span>
              </div>

              {/* Progress bar */}
              <div className="mb-2">
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">
                    Progress
                  </span>
                  <span className="text-gray-900 dark:text-white font-semibold">
                    {milestone.progress}%
                  </span>
                </div>
                {/* Track */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  {/* Fill — width set dynamically via inline style */}
                  <div
                    className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${milestone.progress}%` }}
                  />
                </div>
              </div>

              {/* Footer: target date + days remaining */}
              <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  <span>Target: {milestone.targetDate}</span>
                </div>
                <span className="text-xs">
                  {daysLeft > 0
                    ? `${daysLeft} day${daysLeft === 1 ? '' : 's'} remaining`
                    : daysLeft === 0
                      ? 'Due today'
                      : `${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? '' : 's'} overdue`}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
