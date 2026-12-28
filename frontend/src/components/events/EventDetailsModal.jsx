import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CalendarDays, MapPin, Clock, Edit2, Trash2, CheckCircle2, Lock, Bell } from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { useToast } from '../../context/ToastContext';
import TimePicker12Hour, {
  parseTime12Hour,
  toLocalDateTimeFrom12Hour,
} from './TimePicker12Hour';
import DatePicker from './DatePicker';
import PrivateEventToggle from './PrivateEventToggle';
import {
  CATEGORIES,
  PRIORITIES,
  STATUSES,
  formatDate,
  formatEnumLabel,
  formatTime,
  getCategoryColor,
  getPriorityColor,
  getStatusColor,
  toDateKey,
} from '../../utils/formatters';

export default function EventDetailsModal({ event, isOpen, onClose }) {
  const { updateEvent, deleteEvent } = useEvents();
  const toast = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || '',
        description: event.description || '',
        startDate: event.startDateTime ? toDateKey(event.startDateTime) : '',
        startTime: parseTime12Hour(event.startDateTime),
        endDate: event.endDateTime ? toDateKey(event.endDateTime) : '',
        endTime: parseTime12Hour(event.endDateTime),
        location: event.location || '',
        category: event.category || 'WORK',
        priority: event.priority || 'MEDIUM',
        status: event.status || 'UPCOMING',
        isPrivate: Boolean(event.isPrivate),
        reminderMinutesBefore:
          event.reminderMinutesBefore != null ? String(event.reminderMinutesBefore) : '',
      });
      setIsEditing(false);
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildPayload = (overrides = {}) => ({
    title: event.title,
    description: event.description || null,
    startDateTime: event.startDateTime,
    endDateTime: event.endDateTime,
    location: event.location || null,
    category: event.category,
    priority: event.priority,
    status: event.status,
    isPrivate: Boolean(event.isPrivate),
    reminderMinutesBefore: event.reminderMinutesBefore ?? null,
    ...overrides,
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.startDate || !formData.endDate) return;

    const startDateTime = toLocalDateTimeFrom12Hour(formData.startDate, formData.startTime);
    const endDateTime = toLocalDateTimeFrom12Hour(formData.endDate, formData.endTime);

    if (new Date(endDateTime) < new Date(startDateTime)) {
      toast.error('End date & time must be after start date & time.');
      return;
    }

    setSubmitting(true);
    try {
      await updateEvent(event.id, {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        startDateTime,
        endDateTime,
        location: formData.location.trim() || null,
        category: formData.category,
        priority: formData.priority,
        status: formData.status,
        isPrivate: Boolean(formData.isPrivate),
        reminderMinutesBefore:
          formData.reminderMinutesBefore === '' ? null : Number(formData.reminderMinutesBefore),
      });
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setSubmitting(true);
    try {
      await updateEvent(event.id, buildPayload({ status: newStatus }));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    setSubmitting(true);
    try {
      await deleteEvent(event.id);
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-[14px] rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] border border-transparent focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all';

  return (
    <AnimatePresence>
      {isOpen && event && (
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
            className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl border border-black/[0.06] dark:border-white/[0.1] bg-white/85 dark:bg-[#1C1C1E]/85 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.05] dark:border-white/[0.07]">
              <h2 className="text-[17px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                {isEditing ? 'Edit Event' : 'Event Details'}
              </h2>
              <div className="flex items-center gap-1.5">
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] hover:text-[#0071E3] dark:text-[#98989D] dark:hover:text-[#0A84FF] transition-all active:scale-[0.95] cursor-pointer"
                    title="Edit event"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#86868B] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-[#F5F5F7] transition-all active:scale-[0.95] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      value={formData.title}
                      onChange={handleChange}
                      className={inputClass}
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
                    />
                  </div>

                  {/* Start Date + 12-Hour Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        Start Date
                      </label>
                      <DatePicker
                        value={formData.startDate}
                        onChange={(nextDate) =>
                          setFormData((prev) => ({
                            ...prev,
                            startDate: nextDate,
                            endDate: prev.endDate < nextDate ? nextDate : prev.endDate,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        Start Time
                      </label>
                      <TimePicker12Hour
                        value={formData.startTime}
                        onChange={(startTime) => setFormData((prev) => ({ ...prev, startTime }))}
                      />
                    </div>
                  </div>

                  {/* End Date + 12-Hour Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        End Date
                      </label>
                      <DatePicker
                        value={formData.endDate}
                        minDate={formData.startDate}
                        onChange={(endDate) => setFormData((prev) => ({ ...prev, endDate }))}
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        End Time
                      </label>
                      <TimePicker12Hour
                        value={formData.endTime}
                        onChange={(endTime) => setFormData((prev) => ({ ...prev, endTime }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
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
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        Priority
                      </label>
                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p} className="dark:bg-[#1C1C1E]">
                            {formatEnumLabel(p)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                        Status
                      </label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} className="dark:bg-[#1C1C1E]">
                            {formatEnumLabel(s)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                      Remind me
                    </label>
                    <select
                      name="reminderMinutesBefore"
                      value={formData.reminderMinutesBefore}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" className="dark:bg-[#1C1C1E]">No reminder</option>
                      <option value="15" className="dark:bg-[#1C1C1E]">15 minutes before</option>
                      <option value="60" className="dark:bg-[#1C1C1E]">1 hour before</option>
                      <option value="1440" className="dark:bg-[#1C1C1E]">1 day before</option>
                    </select>
                  </div>

                  <PrivateEventToggle
                    checked={Boolean(formData.isPrivate)}
                    onChange={(isPrivate) => setFormData((prev) => ({ ...prev, isPrivate }))}
                  />

                  <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.07] flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 rounded-full text-[13.5px] font-medium text-[#6E6E73] dark:text-[#98989D] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-all active:scale-[0.98] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-5 py-2 rounded-full text-[13.5px] font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] shadow-[0_2px_8px_rgba(0,113,227,0.28)] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
                    >
                      {submitting ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getCategoryColor(event.category)}`}>
                        {formatEnumLabel(event.category)}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityColor(event.priority)}`}>
                        {formatEnumLabel(event.priority)}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusColor(event.status)}`}>
                        {formatEnumLabel(event.status)}
                      </span>
                      {event.isPrivate && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.1] dark:text-[#F5F5F7]">
                          <Lock className="w-3 h-3" />
                          Private
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {event.title}
                    </h3>

                    {event.description && (
                      <p className="mt-2 text-[14px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
                        {event.description}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-4 text-[13.5px]">
                    <div className="flex items-center gap-3 text-[#1D1D1F] dark:text-[#F5F5F7]">
                      <CalendarDays className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                      <span className="tabular-nums font-medium">{formatDate(event.startDateTime)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[#1D1D1F] dark:text-[#F5F5F7]">
                      <Clock className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                      <span className="tabular-nums">
                        {formatTime(event.startDateTime)} — {formatTime(event.endDateTime)}
                      </span>
                    </div>
                    {event.reminderMinutesBefore != null && (
                      <div className="flex items-center gap-3 text-[#1D1D1F] dark:text-[#F5F5F7]">
                        <Bell className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                        <span>
                          Reminder:{' '}
                          {event.reminderMinutesBefore === 15
                            ? '15 minutes before'
                            : event.reminderMinutesBefore === 60
                              ? '1 hour before'
                              : event.reminderMinutesBefore === 1440
                                ? '1 day before'
                                : `${event.reminderMinutesBefore} minutes before`}
                        </span>
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-3 text-[#1D1D1F] dark:text-[#F5F5F7]">
                        <MapPin className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.07] flex flex-wrap items-center gap-2.5">
                    <button
                      disabled={submitting}
                      onClick={() =>
                        handleStatusChange(event.status === 'COMPLETED' ? 'UPCOMING' : 'COMPLETED')
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium bg-[#34C759]/12 text-[#248A3D] hover:bg-[#34C759]/20 dark:bg-[#30D158]/15 dark:text-[#30D158] dark:hover:bg-[#30D158]/25 disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {event.status === 'COMPLETED' ? 'Mark Upcoming' : 'Mark Completed'}
                    </button>

                    <button
                      disabled={submitting}
                      onClick={() =>
                        handleStatusChange(event.status === 'CANCELLED' ? 'UPCOMING' : 'CANCELLED')
                      }
                      className="px-4 py-2 rounded-full text-[13px] font-medium bg-black/[0.05] text-[#1D1D1F] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:text-[#F5F5F7] dark:hover:bg-white/[0.14] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
                    >
                      {event.status === 'CANCELLED' ? 'Restore' : 'Cancel'}
                    </button>

                    <button
                      disabled={submitting}
                      onClick={handleDelete}
                      className="p-2 rounded-full text-[#86868B] hover:text-[#FF3B30] hover:bg-[#FF3B30]/10 dark:text-[#98989D] dark:hover:text-[#FF453A] dark:hover:bg-[#FF453A]/15 disabled:opacity-50 transition-all active:scale-[0.95] cursor-pointer"
                      title="Delete event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
