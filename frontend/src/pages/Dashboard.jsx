import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Target, CheckCircle2, AlertTriangle, ListTodo, Plus, Calendar } from 'lucide-react';
import MetricCard from '../components/dashboard/MetricCard';
import CountdownSlider from '../components/dashboard/CountdownSlider';
import EventCard from '../components/dashboard/EventCard';
import FocusCard from '../components/dashboard/FocusCard';
import MiniCalendar from '../components/dashboard/MiniCalendar';
import EventDetailsModal from '../components/events/EventDetailsModal';
import { currentUser, dashboardMetrics } from '../data/mockData';
import { useEvents } from '../context/EventContext';

export default function Dashboard() {
  const { events, focusTasks, addFocusTask } = useEvents();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  const greeting = getGreeting();
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // Get upcoming events only (sorted by date)
  const upcomingEvents = events
    .filter((e) => e.status === 'UPCOMING')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 4);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addFocusTask(newTaskTitle.trim());
    setNewTaskTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* ========== HERO GREETING ========== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white/50 dark:bg-[#0a0a0a]/50 backdrop-blur-xl border border-gray-200 dark:border-[#1a1a1a] rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 pb-1">
            {greeting}, {currentUser.name}
          </h1>
          <p className="text-gray-500 dark:text-[#888888] mt-2 font-medium">
            Here's what's happening with your events today.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#111111] border border-gray-200 dark:border-[#222222] rounded-xl text-gray-700 dark:text-[#cccccc] shadow-sm">
          <Calendar className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
          <span className="text-sm font-medium">{currentDate}</span>
        </div>
      </motion.div>

      {/* ========== METRIC CARDS ========== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Upcoming Events"
          value={dashboardMetrics.upcomingEvents}
          icon={CalendarDays}
          color="bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"
        />
        <MetricCard
          title="Milestones"
          value={dashboardMetrics.milestones}
          icon={Target}
          color="bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400"
        />
        <MetricCard
          title="Completed"
          value={dashboardMetrics.completedEvents}
          icon={CheckCircle2}
          color="bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400"
        />
        <MetricCard
          title="Urgent Deadlines"
          value={dashboardMetrics.urgentDeadlines}
          icon={AlertTriangle}
          color="bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
        />
      </div>

      {/* ========== MAIN CONTENT GRID ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Countdown + Events */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Important Event Slider */}
          <CountdownSlider events={events} />

          {/* Upcoming Events */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upcoming Events
              </h2>
              <a
                href="/events"
                className="text-sm text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
              >
                View All →
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {upcomingEvents.map((event, idx) => (
                <div key={event.id} onClick={() => setSelectedEvent(event)} className="cursor-pointer">
                  <EventCard event={event} index={idx} />
                </div>
              ))}
              {upcomingEvents.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-500 dark:text-[#555555]">
                  No upcoming events right now.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Focus + Calendar */}
        <div className="space-y-6">
          {/* Today's Focus */}
          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-[#1a1a1a] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <ListTodo className="w-5 h-5 text-gray-500 dark:text-[#888888]" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Today's Focus
              </h2>
            </div>
            
            {/* Add Task Input */}
            <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="What's your focus today?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-1 bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-[#222222] rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg px-3 py-2 flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* Task List */}
            <div className="space-y-2">
              {focusTasks.length > 0 ? (
                focusTasks.map((task, idx) => (
                  <FocusCard key={task.id} task={task} index={idx} />
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-[#555555] text-center py-4">
                  No focus tasks yet. Add one above!
                </p>
              )}
            </div>
          </div>

          {/* Mini Calendar */}
          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-[#1a1a1a] rounded-2xl p-5">
            <MiniCalendar onEventClick={(event) => setSelectedEvent(event)} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <EventDetailsModal 
        event={events.find(e => e.id === selectedEvent?.id) || selectedEvent} 
        isOpen={!!selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}
