import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Edit2, Trash2, Target } from 'lucide-react';
import { useMilestones } from '../context/MilestoneContext';
import { useToast } from '../context/ToastContext';
import {
  CATEGORIES,
  formatDate,
  formatEnumLabel,
  getCategoryColor,
  getMilestoneElapsedInfo,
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
  });

  useEffect(() => {
    if (milestone) {
      setFormData({
        title: milestone.title || '',
        description: milestone.description || '',
        startDate: milestone.startDate || '',
        category: milestone.category || 'WORK',
      });
    }
  }, [milestone]);

  if (loading && !milestone) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="h-8 w-40 rounded-md bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        <div className="h-60 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 animate-pulse" />
      </div>
    );
  }

  if (!milestone) {
    return (
      <div className="max-w-2xl mx-auto rounded-lg border border-dashed border-zinc-300 dark:border-zinc-800 py-16 text-center">
        <Target className="w-8 h-8 mx-auto mb-2.5 text-zinc-400" />
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Milestone not found
        </p>
        <button
          onClick={() => navigate('/milestones')}
          className="mt-3 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          Back to Milestones
        </button>
      </div>
    );
  }

  const info = getMilestoneElapsedInfo(milestone.startDate);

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
    'w-full px-3 py-2 text-sm rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition';

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/milestones')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Milestones
      </button>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <h1 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Edit Milestone
            </h1>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Title *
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
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Description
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Start Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                  }
                  className={`${inputClass} tabular-nums`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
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
                    <option key={cat} value={cat}>
                      {formatEnumLabel(cat)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3.5 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getCategoryColor(milestone.category)}`}
                  >
                    {formatEnumLabel(milestone.category)}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    {info.status}
                  </span>
                </div>

                <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {milestone.title}
                </h1>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  title="Edit milestone"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDelete}
                  disabled={submitting}
                  className="p-2 rounded-md text-zinc-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 disabled:opacity-50 transition-colors cursor-pointer"
                  title="Delete milestone"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {milestone.description && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {milestone.description}
              </p>
            )}

            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  Progress ({info.label})
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {info.percent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                  style={{ width: `${info.percent}%` }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <CalendarDays className="w-3.5 h-3.5 text-zinc-400" />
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
