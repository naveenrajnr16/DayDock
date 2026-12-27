import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  CheckCircle2,
  Target,
  Clock,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import MetricCard from '../components/dashboard/MetricCard';
import CountdownSlider from '../components/dashboard/CountdownSlider';
import EventCard from '../components/dashboard/EventCard';
import MiniCalendar from '../components/dashboard/MiniCalendar';
import EventDetailsModal from '../components/events/EventDetailsModal';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { api } from '../services/api';
import {
  CATEGORY_CHART_COLORS,
  formatEnumLabel,
  formatTime,
  toDateKey,
} from '../utils/formatters';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { user } = useAuth();
  const { events, loading: eventsLoading, dashboardRevision } = useEvents();
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    let active = true;
    setStatsLoading(true);
    api
      .getDashboard()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch(() => {
        // Fallback stats computed from events if dashboard endpoint is unavailable
      })
      .finally(() => {
        if (active) setStatsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [dashboardRevision]);

  const metrics = stats || {
    totalEvents: events.length,
    upcomingEvents: events.filter((e) => e.status === 'UPCOMING').length,
    completedEvents: events.filter((e) => e.status === 'COMPLETED').length,
    cancelledEvents: events.filter((e) => e.status === 'CANCELLED').length,
    totalMilestones: 0,
  };

  const todayKey = toDateKey(new Date());

  const todaysEvents = useMemo(
    () =>
      events
        .filter((e) => e.startDateTime && toDateKey(e.startDateTime) === todayKey)
        .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime)),
    [events, todayKey],
  );

  const upcomingEvents = useMemo(
    () =>
      events
        .filter((e) => e.status === 'UPCOMING')
        .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime))
        .slice(0, 4),
    [events],
  );

  const categoryData = useMemo(() => {
    const counts = events.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .map(([name, value]) => ({
        name: formatEnumLabel(name),
        raw: name,
        value,
        color: CATEGORY_CHART_COLORS[name] || '#71717a',
      }))
      .sort((a, b) => b.value - a.value);
  }, [events]);

  const formattedToday = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
            {formattedToday}
          </p>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-[88px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 animate-pulse"
            />
          ))
        ) : (
          <>
            <MetricCard
              title="Total Events"
              value={metrics.totalEvents}
              icon={CalendarDays}
            />
            <MetricCard
              title="Upcoming"
              value={metrics.upcomingEvents}
              icon={Clock}
            />
            <MetricCard
              title="Completed"
              value={metrics.completedEvents}
              icon={CheckCircle2}
            />
            <MetricCard
              title="Milestones"
              value={metrics.totalMilestones}
              icon={Target}
            />
          </>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Countdown + Upcoming Events */}
        <div className="lg:col-span-2 space-y-6">
          <CountdownSlider events={events} onEventClick={setSelectedEvent} />

          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Upcoming Events
              </h2>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                View all
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {eventsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-36 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 animate-pulse"
                  />
                ))}
              </div>
            ) : upcomingEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={setSelectedEvent}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-800 py-10 text-center">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  No upcoming events
                </p>
              </div>
            )}
          </section>

          {/* Minimal Event Distribution Donut Chart */}
          {categoryData.length > 0 && (
            <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Event Distribution
              </h2>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-40 h-40 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={48}
                        outerRadius={70}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {categoryData.map((entry) => (
                          <Cell key={entry.raw} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          borderRadius: '8px',
                          border: '1px solid #27272a',
                          backgroundColor: '#18181b',
                          color: '#f4f4f5',
                          fontSize: '12px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-2 w-full">
                  {categoryData.map((item) => (
                    <div
                      key={item.raw}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right: Today's Events + Mini Calendar */}
        <div className="space-y-6">
          <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Today&apos;s Events
              </h2>
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                {todaysEvents.length}
              </span>
            </div>

            {eventsLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-14 rounded-md bg-zinc-100 dark:bg-zinc-800/60 animate-pulse"
                  />
                ))}
              </div>
            ) : todaysEvents.length > 0 ? (
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {todaysEvents.map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    className="w-full text-left py-2.5 first:pt-0 last:pb-0 group cursor-pointer"
                  >
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                      {event.title}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      <span>{formatTime(event.startDateTime)}</span>
                      {event.location && (
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 py-6 text-center">
                No events scheduled for today.
              </p>
            )}
          </section>

          <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
            <MiniCalendar events={events} onEventClick={setSelectedEvent} />
          </section>
        </div>
      </div>

      <EventDetailsModal
        event={events.find((e) => e.id === selectedEvent?.id) || selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
