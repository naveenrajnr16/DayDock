import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  CheckCircle2,
  Target,
  Clock,
  ArrowRight,
  MapPin,
  Lock,
  Eye,
  EyeOff,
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
import { fadeUpItem, staggerContainer } from '../utils/motion';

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
  const [revealedTodayIds, setRevealedTodayIds] = useState(() => new Set());

  const toggleRevealToday = (id) => {
    setRevealedTodayIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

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
        color: CATEGORY_CHART_COLORS[name] || '#86868B',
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
    <div className="w-full space-y-6">
      {/* Editorial Apple Hero Greeting */}
      <header className="flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/[0.06] dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.05] backdrop-blur-xl px-3 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
            {formattedToday}
          </span>
        </div>

        <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-tight">
          <span className="font-normal text-[#6E6E73] dark:text-[#98989D]">
            {getGreeting()},{' '}
          </span>
          <span className="font-semibold bg-gradient-to-b from-[#1D1D1F] to-[#48484A] dark:from-[#FFFFFF] dark:to-[#A1A1A6] bg-clip-text text-transparent">
            {firstName}
          </span>
        </h1>
      </header>

      {/* 4 iOS/macOS-style Metric Widgets aligned to full grid width */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5"
      >
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-[106px] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] animate-pulse"
            />
          ))
        ) : (
          <>
            <motion.div variants={fadeUpItem}>
              <MetricCard
                title="Total Events"
                value={metrics.totalEvents}
                icon={CalendarDays}
                tintClass="bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/15 dark:text-[#409CFF]"
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <MetricCard
                title="Upcoming"
                value={metrics.upcomingEvents}
                icon={Clock}
                tintClass="bg-[#FF9500]/12 text-[#C96B00] dark:bg-[#FF9F0A]/15 dark:text-[#FF9F0A]"
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <MetricCard
                title="Completed"
                value={metrics.completedEvents}
                icon={CheckCircle2}
                tintClass="bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/15 dark:text-[#30D158]"
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <MetricCard
                title="Milestones"
                value={metrics.totalMilestones}
                icon={Target}
                tintClass="bg-[#AF52DE]/12 text-[#8944AB] dark:bg-[#BF5AF2]/15 dark:text-[#DA8FFF]"
              />
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Main Content Grid (same gap-5 & full width as metric row above) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Left: Countdown + Upcoming Events + Distribution */}
        <div className="lg:col-span-2 space-y-6">
          <CountdownSlider events={events} onEventClick={setSelectedEvent} />

          <section>
            <div className="flex items-center justify-between mb-3.5 px-0.5">
              <h2 className="text-[16px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                Upcoming Events
              </h2>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:opacity-80 transition-opacity"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {eventsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-36 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] animate-pulse"
                  />
                ))}
              </div>
            ) : upcomingEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={setSelectedEvent}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] py-12 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                <p className="text-[14px] text-[#86868B] dark:text-[#98989D]">
                  No upcoming events
                </p>
              </div>
            )}
          </section>

          {categoryData.length > 0 && (
            <section className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <h2 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-4">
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
                        paddingAngle={4}
                        stroke="none"
                      >
                        {categoryData.map((entry) => (
                          <Cell key={entry.raw} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          borderRadius: '14px',
                          border: '1px solid rgba(255,255,255,0.1)',
                          backgroundColor: '#1C1C1E',
                          color: '#F5F5F7',
                          fontSize: '12px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 w-full">
                  {categoryData.map((item) => (
                    <div
                      key={item.raw}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="inline-flex items-center gap-2 text-[#6E6E73] dark:text-[#98989D]">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>
                      <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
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
          <section className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                Today&apos;s Events
              </h2>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[11px] font-semibold text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                {todaysEvents.length}
              </span>
            </div>

            {eventsLoading ? (
              <div className="space-y-2.5">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-14 rounded-2xl bg-black/[0.04] dark:bg-white/[0.05] animate-pulse"
                  />
                ))}
              </div>
            ) : todaysEvents.length > 0 ? (
              <div className="space-y-2">
                {todaysEvents.map((event) => {
                  const isMasked = Boolean(event.isPrivate) && !revealedTodayIds.has(event.id);
                  return (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="w-full text-left p-3 rounded-2xl bg-[#F5F5F7] dark:bg-[#2C2C2E]/70 hover:bg-[#EBEBF0] dark:hover:bg-[#2C2C2E] transition-all active:scale-[0.98] group cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors truncate">
                          {event.isPrivate && <Lock className="w-3 h-3 text-[#86868B] shrink-0" />}
                          <span className="truncate">{isMasked ? 'Private Event' : event.title}</span>
                        </p>
                        {event.isPrivate && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleRevealToday(event.id);
                            }}
                            className="p-1 rounded-full text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] shrink-0 cursor-pointer"
                            aria-label={isMasked ? 'Reveal private event' : 'Hide private event'}
                          >
                            {isMasked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-[12px] text-[#86868B] dark:text-[#98989D] tabular-nums">
                        <span>{formatTime(event.startDateTime)}</span>
                        {event.location && (
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 shrink-0" />
                            {isMasked ? 'Hidden location' : event.location}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-[13px] text-[#86868B] dark:text-[#98989D] py-8 text-center">
                No events scheduled today.
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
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
