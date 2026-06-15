import { motion } from 'framer-motion';
import { Users, Clock, Tag, BarChart3 } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { weeklyProgress } from '../data/mockData';
import {
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Map event categories to colors for the PieChart
const CATEGORY_COLORS = {
  WORK: '#6366f1',
  STUDY: '#22c55e',
  PERSONAL: '#f59e0b',
  HEALTH: '#ef4444',
  FINANCE: '#8b5cf6',
  TRAVEL: '#06b6d4',
};

// ─── Custom tooltip for Recharts (respects dark mode via inline styles) ─────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-[#222] rounded-lg shadow-lg p-3 text-sm">
      {label && (
        <p className="font-medium text-gray-900 dark:text-white mb-1">{label}</p>
      )}
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color }} className="text-xs">
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function Analytics() {
  const { events } = useEvents();

  // 1. Calculate Category Leaderboard & Pie Chart Data
  const categoryCounts = events.reduce((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {});

  const leaderboard = Object.entries(categoryCounts)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const pieData = leaderboard.map(item => ({
    name: item.category,
    value: item.count,
    color: CATEGORY_COLORS[item.category] || '#9ca3af'
  }));

  // 2. Mock some recent activity based on the events
  const recentActivity = events.slice().reverse().slice(0, 5).map((evt, idx) => ({
    id: evt.id || idx,
    user: 'Naveen Raj',
    initials: 'NR',
    action: evt.status === 'COMPLETED' ? 'completed event' : 'added upcoming event',
    target: evt.title,
    category: evt.category,
    timeAgo: `${(idx + 1) * 12}m ago`,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto space-y-6"
    >
      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#111] flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-[#00ff88]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-[#888888]">
            Overview of your event activity
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Row 1, Left Column: Category Leaderboard */}
        <div className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Category Leaderboard</h2>
              <p className="text-sm text-gray-500 dark:text-[#888888]">Most active event categories</p>
            </div>
            <Users className="w-5 h-5 text-gray-400 dark:text-[#555555]" />
          </div>

          <div className="mt-6 space-y-5">
            {leaderboard.map((item, index) => (
              <div key={item.category} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  {/* Rank Circle */}
                  <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-[#2a2a2a] flex items-center justify-center text-xs font-medium text-gray-600 dark:text-[#a0a0a0]">
                    {index + 1}
                  </div>
                  
                  {/* Category Name & Subtext */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-[#e0e0e0]">
                      {item.category.charAt(0) + item.category.slice(1).toLowerCase()}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-[#666666]">
                      {item.count} total events
                    </p>
                  </div>
                </div>

                {/* Stat/Value */}
                <div className="text-sm font-semibold text-emerald-600 dark:text-[#00ff88]">
                  {item.count} Active
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 1, Right Column: Recent Activity */}
        <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
            <p className="text-sm text-gray-500 dark:text-[#888888]">Live feed across all events</p>
          </div>

          <div className="space-y-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                {/* User Avatar Circle */}
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-gray-800 border border-indigo-200 dark:border-[#2a2a2a] flex items-center justify-center shrink-0 mt-1">
                  <span className="text-xs font-semibold text-indigo-700 dark:text-[#888888]">
                    {activity.initials}
                  </span>
                </div>

                {/* Activity Content */}
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-[#cccccc]">
                    <span className="font-semibold text-gray-900 dark:text-white">{activity.user}</span>
                    {' '}{activity.action}{' '}
                    <span className="font-medium text-gray-900 dark:text-white">{activity.target}</span>
                  </p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    {/* Category Tag */}
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-[#222222] text-gray-700 dark:text-[#a0a0a0]">
                      <Tag className="w-3 h-3" />
                      {activity.category}
                    </span>
                    
                    {/* Timestamp */}
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-[#555555]">
                      <Clock className="w-3 h-3" />
                      {activity.timeAgo}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2, Left: Donut Chart */}
        <div className="lg:col-span-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
            Event Distribution
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={4}
                  dataKey="value"
                  nameKey="name"
                >
                  {pieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '12px' }}
                  formatter={(value) => (
                    <span className="text-gray-600 dark:text-[#888888]">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2, Right: Progress Area Chart */}
        <div className="lg:col-span-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
            Task & Event Progress
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyProgress}>
                <defs>
                  <linearGradient id="neonGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ff88" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.2} vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: '#888888' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#888888' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="tasks"
                  name="Tasks"
                  stroke="#00ff88"
                  strokeWidth={3}
                  fill="url(#neonGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
