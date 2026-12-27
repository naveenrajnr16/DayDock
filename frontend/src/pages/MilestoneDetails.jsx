import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Edit2, Trash2, Target, CheckCircle2 } from 'lucide-react';
import { useMilestones } from '../context/MilestoneContext';
import { useToast } from '../context/ToastContext';
import DatePicker from '../components/events/DatePicker';
import ProgressSlider from '../components/milestones/ProgressSlider';
import {
  CATEGORIES,
  formatDate,
  formatEnumLabel,
  getCategoryColor,
} from '../utils/formatters';

export default function MilestoneDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { milestones, loading, updateMilestone, deleteMilestone } = useMilestones();
  const toast = useToast();

  const milestone = milestones.find((m) => String(m.id) === String(id));
  const [isEditing, setIsEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    category: 'WORK',
    progress: 0,
  });

  useEffect(() => {
    if (milestone) {
      setFormData({
        title: milestone.title || '',
        description: milestone.description || '',
        startDate: milestone.startDate || '',
        category: milestone.category || 'WORK',
        progress: Number(milestone.progress) || 0,
      });
    }
  }, [milestone]);

  if (loading && !milestone) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="h-6 w-36 rounded-full bg-black/[0.06] dark:bg-white/[0.08] animate-pulse" />
        <div className="h-64 rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] animate-pulse" />
      </div>
    );
  }

  if (!milestone) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] py-16 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        <Target className="w-8 h-8 mx-auto mb-2.5 text-[#86868B]" />
        <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
          Milestone not found
        </p>
        <button
          onClick={() => navigate('/milestones')}
          className="mt-3 text-[13px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:opacity-80 cursor-pointer"
        >
          Back to Milestones
        </button>
      </div>
    );
  }

  const progress = Math.max(0, Math.min(100, Number(milestone.progress) || 0));
  const isCompleted = progress === 100 || milestone.status === 'COMPLETED';

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.startDate) return;
    setSubmitting(true);
    try {
      await updateMilestone(milestone.id, {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        startDate: formData.startDate,
        category: formData.category,
        progress: Number(formData.progress) || 0,
      });
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this milestone? This cannot be undone.')) return;
    setSubmitting(true);
    try {
      await deleteMilestone(milestone.id);
      navigate('/milestones', { replace: true });
    } catch (err) {
      toast.error(err.message);
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 text-[14px] rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all';

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <button
        onClick={() => navigate('/milestones')}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:opacity-80 transition-opacity cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Milestones
      </button>

      <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <h1 className="text-[19px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Edit Milestone
            </h1>

            <div>
              <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                Notes
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                  Start Date
                </label>
                <DatePicker
                  value={formData.startDate}
                  onChange={(startDate) =>
                    setFormData((prev) => ({ ...prev, startDate }))
                  }
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className={inputClass}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="dark:bg-[#1C1C1E]">
                      {formatEnumLabel(cat)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-4">
              <ProgressSlider
                label="Progress"
                value={formData.progress}
                onChange={(progress) => setFormData((prev) => ({ ...prev, progress }))}
              />
            </div>

            <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.07] flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="min-h-[44px] px-4 py-2 rounded-full text-[13.5px] font-medium text-[#6E6E73] dark:text-[#98989D] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-all active:scale-[0.98] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] px-5 py-2 rounded-full text-[13.5px] font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] shadow-[0_2px_8px_rgba(0,113,227,0.28)] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
              >
                {submitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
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

                <h1 className="text-[24px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {milestone.title}
                </h1>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] hover:text-[#0071E3] dark:text-[#98989D] dark:hover:text-[#0A84FF] transition-all active:scale-[0.95] cursor-pointer"
                  title="Edit milestone"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDelete}
                  disabled={submitting}
                  className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] hover:text-[#FF3B30] hover:bg-[#FF3B30]/10 dark:text-[#98989D] dark:hover:text-[#FF453A] dark:hover:bg-[#FF453A]/15 disabled:opacity-50 transition-all active:scale-[0.95] cursor-pointer"
                  title="Delete milestone"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {milestone.description && (
              <p className="text-[14.5px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
                {milestone.description}
              </p>
            )}

            <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#2C2C2E]/70 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#6E6E73] dark:text-[#98989D]">
                  Progress
                </span>
                <span
                  className={`font-semibold tabular-nums ${
                    isCompleted
                      ? 'text-[#248A3D] dark:text-[#30D158]'
                      : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                  }`}
                >
                  {progress}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.1] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isCompleted ? 'bg-[#34C759]' : 'bg-[#0071E3] dark:bg-[#0A84FF]'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#86868B] dark:text-[#98989D]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <CalendarDays className="w-4 h-4" />
                Start Date: {formatDate(milestone.startDate)}
              </span>
              {milestone.createdAt && (
                <span className="tabular-nums">
                  Created {formatDate(milestone.createdAt)}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
