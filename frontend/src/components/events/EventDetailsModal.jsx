import { useState, useEffect } from 'react';
import {
  X,
  CalendarDays,
  MapPin,
  Clock,
  Edit2,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { useToast } from '../../context/ToastContext';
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
  toBackendLocalDateTime,
  toDateTimeLocalValue,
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
        startDateTime: toDateTimeLocalValue(event.startDateTime),
        endDateTime: toDateTimeLocalValue(event.endDateTime),
        location: event.location || '',
        category: event.category || 'WORK',
        priority: event.priority || 'MEDIUM',
        status: event.status || 'UPCOMING',
      });
      setIsEditing(false);
    }
  }, [event]);

  if (!isOpen || !event) return null;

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
    ...overrides,
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.startDateTime || !formData.endDateTime) return;
    if (new Date(formData.endDateTime) < new Date(formData.startDateTime)) {
      toast.error('End time must be after start time.');
      return;
    }

    setSubmitting(true);
    try {
      await updateEvent(event.id, {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        startDateTime: toBackendLocalDateTime(formData.startDateTime),
        endDateTime: toBackendLocalDateTime(formData.endDateTime),
        location: formData.location.trim() || null,
        category: formData.category,
        priority: formData.priority,
        status: formData.status,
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
    'w-full px-3 py-2 text-sm rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            {isEditing ? 'Edit Event' : 'Event Details'}
          </h2>
          <div className="flex items-center gap-1">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Edit event"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Title *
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
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Start *
                  </label>
                  <input
                    type="datetime-local"
                    name="startDateTime"
                    required
                    value={formData.startDateTime}
                    onChange={handleChange}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    End *
                  </label>
                  <input
                    type="datetime-local"
                    name="endDateTime"
                    required
                    value={formData.endDateTime}
                    onChange={handleChange}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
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
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {formatEnumLabel(cat)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {formatEnumLabel(p)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {formatEnumLabel(s)}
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
            <div className="space-y-5">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getCategoryColor(event.category)}`}
                  >
                    {formatEnumLabel(event.category)}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getPriorityColor(event.priority)}`}
                  >
                    {formatEnumLabel(event.priority)}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${getStatusColor(event.status)}`}
                  >
                    {formatEnumLabel(event.status)}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {event.title}
                </h3>

                {event.description && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {event.description}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-sm">
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <CalendarDays className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="tabular-nums">{formatDate(event.startDateTime)}</span>
                </div>
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="tabular-nums">
                    {formatTime(event.startDateTime)} — {formatTime(event.endDateTime)}
                  </span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                    <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{event.location}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2">
                <button
                  disabled={submitting}
                  onClick={() =>
                    handleStatusChange(event.status === 'COMPLETED' ? 'UPCOMING' : 'COMPLETED')
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {event.status === 'COMPLETED' ? 'Mark Upcoming' : 'Mark Completed'}
                </button>

                <button
                  disabled={submitting}
                  onClick={() =>
                    handleStatusChange(event.status === 'CANCELLED' ? 'UPCOMING' : 'CANCELLED')
                  }
                  className="px-3 py-2 rounded-md text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {event.status === 'CANCELLED' ? 'Restore' : 'Cancel'}
                </button>

                <button
                  disabled={submitting}
                  onClick={handleDelete}
                  className="p-2 rounded-md text-zinc-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 disabled:opacity-50 transition-colors cursor-pointer"
                  title="Delete event"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
