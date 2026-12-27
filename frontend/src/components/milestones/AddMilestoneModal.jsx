import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useMilestones } from '../../context/MilestoneContext';
import { useToast } from '../../context/ToastContext';
import DatePicker from '../events/DatePicker';
import ProgressSlider from './ProgressSlider';
import { CATEGORIES, formatEnumLabel, toDateKey } from '../../utils/formatters';

export default function AddMilestoneModal({ isOpen, onClose }) {
  const { addMilestone } = useMilestones();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'WORK',
    startDate: toDateKey(new Date()),
    progress: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.startDate) return;

    setSubmitting(true);
    try {
      await addMilestone({
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        category: formData.category,
        startDate: formData.startDate,
        progress: Number(formData.progress) || 0,
      });
      setFormData({
        title: '',
        description: '',
        category: 'WORK',
        startDate: toDateKey(new Date()),
        progress: 0,
      });
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 text-[14px] rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] dark:placeholder:text-[#98989D] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 dark:bg-black/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border border-black/[0.06] dark:border-white/[0.1] bg-white/85 dark:bg-[#1C1C1E]/85 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.05] dark:border-white/[0.07]">
              <div>
                <h2 className="text-[17px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  New Milestone
                </h2>
                <p className="text-[12.5px] text-[#86868B] dark:text-[#98989D] mt-0.5">
                  Track an event or project goal.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#86868B] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-[#F5F5F7] transition-all active:scale-[0.95] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  autoFocus
                  value={formData.title}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Launch Event Website"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                  Notes
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="What does completing this goal look like?"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                    Start Date
                  </label>
                  <DatePicker
                    value={formData.startDate}
                    onChange={(startDate) => setFormData((prev) => ({ ...prev, startDate }))}
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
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

              {/* Initial Progress Slider */}
              <div className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-4">
                <ProgressSlider
                  label="Initial Progress"
                  value={formData.progress}
                  onChange={(progress) => setFormData((prev) => ({ ...prev, progress }))}
                />
              </div>

              <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.07] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-full text-[13.5px] font-medium text-[#6E6E73] dark:text-[#98989D] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-all active:scale-[0.98] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[13.5px] font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] shadow-[0_2px_8px_rgba(0,113,227,0.28)] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
                >
                  {submitting ? 'Creating...' : 'Create Milestone'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
