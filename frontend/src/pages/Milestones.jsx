import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Target, CalendarDays, ArrowRight } from 'lucide-react';
import { useMilestones } from '../context/MilestoneContext';
import AddMilestoneModal from '../components/milestones/AddMilestoneModal';
import {
  formatDate,
  formatEnumLabel,
  getCategoryColor,
  getMilestoneElapsedInfo,
} from '../utils/formatters';

export default function Milestones() {
  const { milestones, loading } = useMilestones();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Milestones
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
            {milestones.length} {milestones.length === 1 ? 'goal' : 'goals'}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3.5 py-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Milestone
        </button>
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      ) : milestones.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-800 py-16 text-center">
          <Target className="w-8 h-8 mx-auto mb-2.5 text-zinc-400" />
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            No milestones yet
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Add a goal to track progress toward your upcoming events.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {milestones.map((milestone) => {
            const info = getMilestoneElapsedInfo(milestone.startDate);

            return (
              <Link
                key={milestone.id}
                to={`/milestones/${milestone.id}`}
                className="group rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getCategoryColor(milestone.category)}`}
                  >
                    {formatEnumLabel(milestone.category)}
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {info.status}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {milestone.title}
                </h3>

                {milestone.description && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                    {milestone.description}
                  </p>
                )}

                {/* Minimal Progress Bar */}
                <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {info.label}
                    </span>
                    <span className="font-medium text-zinc-700 dark:text-zinc-300 tabular-nums">
                      {info.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                      style={{ width: `${info.percent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <CalendarDays className="w-3.5 h-3.5 text-zinc-400" />
                    Start: {formatDate(milestone.startDate)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                    Open
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <AddMilestoneModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
