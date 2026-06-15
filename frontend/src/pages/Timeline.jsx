/**
 * Timeline.jsx
 *
 * A beautiful vertical timeline visualization of the user's journey.
 * - Center-aligned line on desktop, left-aligned on mobile
 * - Items alternate left / right on larger screens
 * - Each node has a colored icon circle sitting on the timeline
 * - Framer Motion stagger animation for a smooth entrance
 *
 * Key concepts:
 *   Framer Motion variants – define parent + child animation presets
 *   Icon mapping          – convert a string like "Briefcase" to a component
 *   Responsive design     – md: breakpoint switches layout from mobile to desktop
 */

import { motion } from 'framer-motion';
import {
  Clock,
  GraduationCap,
  Briefcase,
  Rocket,
  Code,
  Award,
} from 'lucide-react';
import { timelineItems } from '../data/mockData';

// ─── Map the icon *string* from mockData to the actual Lucide component ─────
const ICON_MAP = {
  GraduationCap,
  Briefcase,
  Rocket,
  Code,
  Award,
};

// ─── Framer Motion variants for staggered entrance ──────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

// ─── Helper: format 'YYYY-MM-DD' into a readable string ────────────────────
function formatDate(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Timeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
          <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Journey</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            A timeline of milestones and achievements
          </p>
        </div>
      </div>

      {/* ── Timeline ────────────────────────────────────────────────────── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative"
      >
        {/* Vertical center line (left on mobile, center on md+) */}
        <div className="absolute top-0 bottom-0 left-5 md:left-1/2 w-0.5 bg-gray-200 dark:bg-gray-700 -translate-x-1/2" />

        <div className="space-y-10 md:space-y-12">
          {timelineItems.map((item, index) => {
            // Even items go to the LEFT on desktop, odd items to the RIGHT
            const isLeft = index % 2 === 0;
            const IconComponent = ICON_MAP[item.icon] || Clock;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative flex items-start md:items-center"
              >
                {/* ── Desktop layout: alternating sides ─────────────── */}

                {/* LEFT card (visible only for even items on md+) */}
                <div
                  className={`hidden md:block w-1/2 pr-10 ${
                    isLeft ? '' : 'invisible'
                  }`}
                >
                  <TimelineCard item={item} align="right" />
                </div>

                {/* CENTER dot on the timeline */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-gray-950 shadow-md"
                    style={{ backgroundColor: item.color }}
                  >
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* RIGHT card (visible only for odd items on md+) */}
                <div
                  className={`hidden md:block w-1/2 pl-10 ${
                    isLeft ? 'invisible' : ''
                  }`}
                >
                  <TimelineCard item={item} align="left" />
                </div>

                {/* ── Mobile layout: single column, card on the right ─ */}
                <div className="md:hidden pl-14 w-full">
                  <TimelineCard item={item} align="left" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── TimelineCard sub-component ──────────────────────────────────────────────
function TimelineCard({ item, align }) {
  return (
    <div
      className={`
        bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800
        p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300
        ${align === 'right' ? 'text-right' : 'text-left'}
      `}
    >
      {/* Date badge */}
      <span className="inline-block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
        {formatDate(item.date)}
      </span>

      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
        {item.title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}
