/**
 * Dashboard.jsx
 * 
 * The main dashboard page — the heart of the EventSphere app.
 * 
 * Sections:
 * 1. Hero greeting with user's name
 * 2. Metric cards (stats overview)
 * 3. Next Important Event countdown
 * 4. Upcoming Events cards
 * 5. Today's Focus tasks
 * 6. Mini Calendar widget
 */

import { motion } from 'framer-motion';
import { CalendarDays, Target, CheckCircle2, AlertTriangle, ListTodo } from 'lucide-react';
import MetricCard from '../components/dashboard/MetricCard';
import CountdownCard from '../components/dashboard/CountdownCard';
import EventCard from '../components/dashboard/EventCard';
import FocusCard from '../components/dashboard/FocusCard';
import MiniCalendar from '../components/dashboard/MiniCalendar';
import { currentUser, dashboardMetrics, todaysFocus } from '../data/mockData';
import { useEvents } from '../context/EventContext';

export default function Dashboard() {
  const { events } = useEvents();
  
  // Get current greeting based on time of day
  const greeting = getGreeting();

  // Find the next upcoming HIGH priority event for the countdown
  const nextImportantEvent = events
    .filter((e) => e.status === 'UPCOMING' && e.priority === 'HIGH')
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

  // Get upcoming events only (sorted by date)
  const upcomingEvents = events
    .filter((e) => e.status === 'UPCOMING')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 4); // Show max 4

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* ========== HERO GREETING ========== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 pb-1">
          {greeting}, {currentUser.name} 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here's what's happening with your events today.
        </p>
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
        {/* Left column: Countdown + Events (takes 2 cols on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Important Event Countdown */}
          {nextImportantEvent && (
            <CountdownCard event={nextImportantEvent} />
          )}

          {/* Upcoming Events */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upcoming Events
              </h2>
              <a
                href="/events"
                className="text-sm text-indigo-500 hover:text-indigo-600 font-medium"
              >
                View All →
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {upcomingEvents.map((event, idx) => (
                <EventCard key={event.id} event={event} index={idx} />
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Focus + Calendar */}
        <div className="space-y-6">
          {/* Today's Focus */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ListTodo className="w-5 h-5 text-gray-500" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Today's Focus
              </h2>
            </div>
            <div className="space-y-2">
              {todaysFocus.map((task, idx) => (
                <FocusCard key={task.id} task={task} index={idx} />
              ))}
            </div>
          </div>

          {/* Mini Calendar */}
          <MiniCalendar />
        </div>
      </div>
    </div>
  );
}

/**
 * Helper: Get a greeting based on the current time of day.
 */
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}
