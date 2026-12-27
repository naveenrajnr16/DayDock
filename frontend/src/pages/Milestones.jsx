import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Target, CalendarDays, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useMilestones } from '../context/MilestoneContext';
import { useToast } from '../context/ToastContext';
import AddMilestoneModal from '../components/milestones/AddMilestoneModal';
import ProgressSlider from '../components/milestones/ProgressSlider';
import {
  formatDate,
  formatEnumLabel,
  getCategoryColor,
} from '../utils/formatters';
import { fadeUpItem, staggerContainer } from '../utils/motion';

function MilestoneCard({ milestone, onUpdateProgress }) {
  const savedProgress = Math.max(0, Math.min(100, Number(milestone.progress) || 0));
  const [draftProgress, setDraftProgress] = useState(savedProgress);
  const [saving, setSaving] = useState(false);

  // Sync draft when milestone updates externally
  if (!saving && draftProgress !== savedProgress && document.activeElement?.type !== 'range') {
    setDraftProgress(savedProgress);
  }

  const isCompleted = draftProgress === 100 || milestone.status === 'COMPLETED';

  const commitProgress = async (nextValue) => {
    const clamped = Math.max(0, Math.min(100, Number(nextValue) || 0));
    setDraftProgress(clamped);
    if (clamped === savedProgress) return;

    setSaving(true);
    try {
      await onUpdateProgress(milestone, clamped);
    } catch {
      setDraftProgress(savedProgress);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-[#1C1C1E]/85 backdrop-blur-xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-200 flex flex-col">
      {/* Top Row: Category + Status + Mark Done */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getCategoryColor(milestone.category)}`}>
            {formatEnumLabel(milestone.category)}
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/15 dark:text-[#30D158]">
              <CheckCircle2 className="w-3 h-3" />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#98989D]">
              In Progress
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={saving || savedProgress === 100}
          onClick={() => commitProgress(100)}
          title={savedProgress === 100 ? 'Already completed' : 'Mark as 100% done'}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-all active:scale-[0.95] shrink-0 ${
            savedProgress === 100
              ? 'bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/15 dark:text-[#30D158] cursor-default'
              : 'bg-black/[0.04] text-[#6E6E73] hover:bg-[#34C759]/12 hover:text-[#248A3D] dark:bg-white/[0.08] dark:text-[#98989D] dark:hover:bg-[#30D158]/15 dark:hover:text-[#30D158] cursor-pointer'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{savedProgress === 100 ? 'Done' : 'Mark Done'}</span>
        </button>
      </div>

      {/* Title & Notes */}
      <Link to={`/milestones/${milestone.id}`} className="group">
        <h3 className="text-[17px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors">
          {milestone.title}
        </h3>
      </Link>

      {milestone.description && (
        <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-1.5 line-clamp-2 leading-relaxed">
          {milestone.description}
        </p>
      )}

      {/* Interactive Inline Progress Slider */}
      <div className="mt-5 pt-4 border-t border-black/[0.05] dark:border-white/[0.06]">
        <ProgressSlider
          label={saving ? 'Saving...' : 'Progress'}
          value={draftProgress}
          onChange={setDraftProgress}
          onCommit={commitProgress}
          showPresets={false}
        />
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between text-[12px] text-[#86868B] dark:text-[#98989D]">
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <CalendarDays className="w-3.5 h-3.5" />
          Start: {formatDate(milestone.startDate)}
        </span>
        <Link
          to={`/milestones/${milestone.id}`}
          className="inline-flex items-center gap-1 font-medium text-[#0071E3] dark:text-[#409CFF] hover:opacity-80 transition-opacity"
        >
          Details
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default function Milestones() {
  const { milestones, loading, updateMilestone } = useMilestones();
  const toast = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUpdateProgress = async (milestone, nextProgress) => {
    try {
      await updateMilestone(milestone.id, {
        title: milestone.title,
        description: milestone.description || null,
        startDate: milestone.startDate,
        category: milestone.category,
        progress: nextProgress,
      });
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Milestones
          </h1>
          <p className="text-[14px] text-[#86868B] dark:text-[#98989D] mt-0.5 tabular-nums">
            {milestones.length} {milestones.length === 1 ? 'goal' : 'goals'}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[13.5px] font-medium px-4 py-2 shadow-[0_2px_8px_rgba(0,113,227,0.28)] transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          New Milestone
        </button>
      </div>

      {/* List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] animate-pulse"
            />
          ))}
        </div>
      ) : milestones.length === 0 ? (
        <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] py-16 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <div className="w-12 h-12 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center mx-auto mb-3">
            <Target className="w-6 h-6 text-[#86868B] dark:text-[#98989D]" />
          </div>
          <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            No milestones yet
          </p>
          <p className="text-[13px] text-[#86868B] dark:text-[#98989D] mt-1">
            Add a goal to track progress toward your upcoming events.
          </p>
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {milestones.map((milestone) => (
            <motion.div key={milestone.id} variants={fadeUpItem}>
              <MilestoneCard
                milestone={milestone}
                onUpdateProgress={handleUpdateProgress}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      <AddMilestoneModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
