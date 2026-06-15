
/**
 * mockData.js
 * 
 * All mock data for the EventSphere application.
 * This file simulates what would normally come from a backend API.
 * 
 * When you're ready to connect to the real backend, replace these
 * with actual API calls (e.g., using fetch or axios).
 */

// ============================================
// USER DATA
// ============================================
export const currentUser = {
  name: 'Naveen',
  fullName: 'Naveen Raj',
  email: 'naveen@eventsphere.com',
  avatar: null,  // We'll use initials as fallback
  joinedDate: '2024-06-01',
  role: 'Student',
};

// ============================================
// DASHBOARD METRICS
// ============================================
export const dashboardMetrics = {
  upcomingEvents: 8,
  milestones: 5,
  completedEvents: 23,
  urgentDeadlines: 3,
};

// ============================================
// EVENTS DATA
// ============================================
export const events = [
  {
    id: 1,
    title: 'Project Review Meeting',
    description: 'Final review of the semester project with the faculty panel.',
    date: '2026-06-18',
    time: '10:00 AM',
    location: 'SKCT - Seminar Hall',
    category: 'WORK',
    priority: 'HIGH',
    status: 'UPCOMING',
  },
  {
    id: 2,
    title: 'Web Development Workshop',
    description: 'Hands-on workshop covering React and Node.js fundamentals.',
    date: '2026-06-20',
    time: '2:00 PM',
    location: 'Tech Lab 3',
    category: 'STUDY',
    priority: 'MEDIUM',
    status: 'UPCOMING',
  },
  {
    id: 3,
    title: 'Team Standup',
    description: 'Daily standup with the development team.',
    date: '2026-06-16',
    time: '9:00 AM',
    location: 'Online - Google Meet',
    category: 'WORK',
    priority: 'LOW',
    status: 'UPCOMING',
  },
  {
    id: 4,
    title: 'Fitness Session',
    description: 'Morning workout routine at the campus gym.',
    date: '2026-06-17',
    time: '6:30 AM',
    location: 'Campus Gym',
    category: 'HEALTH',
    priority: 'LOW',
    status: 'UPCOMING',
  },
  {
    id: 5,
    title: 'Budget Review',
    description: 'Monthly personal finance review and planning.',
    date: '2026-06-25',
    time: '7:00 PM',
    location: 'Home',
    category: 'FINANCE',
    priority: 'MEDIUM',
    status: 'UPCOMING',
  },
  {
    id: 6,
    title: 'College Fest Planning',
    description: 'Planning committee meeting for the annual college fest.',
    date: '2026-06-10',
    time: '3:00 PM',
    location: 'SKCT - Conference Room',
    category: 'PERSONAL',
    priority: 'HIGH',
    status: 'COMPLETED',
  },
  {
    id: 7,
    title: 'Database Assignment',
    description: 'Complete and submit the database normalization assignment.',
    date: '2026-06-08',
    time: '11:59 PM',
    location: 'Online Submission',
    category: 'STUDY',
    priority: 'HIGH',
    status: 'COMPLETED',
  },
  {
    id: 8,
    title: 'Weekend Trip',
    description: 'Weekend trip to Ooty with friends.',
    date: '2026-06-05',
    time: '6:00 AM',
    location: 'Ooty',
    category: 'TRAVEL',
    priority: 'LOW',
    status: 'COMPLETED',
  },
  {
    id: 9,
    title: 'Client Poster Delivery',
    description: 'Deliver the completed poster design to the client.',
    date: '2026-06-16',
    time: '5:00 PM',
    location: 'Email',
    category: 'WORK',
    priority: 'HIGH',
    status: 'UPCOMING',
  },
  {
    id: 10,
    title: 'Hackathon Registration',
    description: 'Register for the upcoming national hackathon.',
    date: '2026-06-12',
    time: '12:00 PM',
    location: 'Online',
    category: 'STUDY',
    priority: 'MEDIUM',
    status: 'CANCELLED',
  },
];

// ============================================
// MILESTONES DATA
// ============================================
export const milestones = [
  {
    id: 1,
    title: 'Final Year Project Submission',
    description: 'Complete and submit the final year capstone project.',
    targetDate: '2026-08-15',
    category: 'STUDY',
    progress: 68,
    completed: false,
  },
  {
    id: 2,
    title: 'Placement Drive Preparation',
    description: 'Prepare for campus placement interviews and aptitude tests.',
    targetDate: '2026-09-01',
    category: 'WORK',
    progress: 45,
    completed: false,
  },
  {
    id: 3,
    title: 'Internship Completion',
    description: 'Complete the 6-month internship at the software company.',
    targetDate: '2026-07-31',
    category: 'WORK',
    progress: 82,
    completed: false,
  },
  {
    id: 4,
    title: 'Learn System Design',
    description: 'Complete the system design course and build 3 projects.',
    targetDate: '2026-10-01',
    category: 'STUDY',
    progress: 30,
    completed: false,
  },
  {
    id: 5,
    title: 'Portfolio Website Launch',
    description: 'Design and launch personal portfolio website.',
    targetDate: '2026-06-01',
    category: 'PERSONAL',
    progress: 100,
    completed: true,
  },
];

// ============================================
// TIMELINE DATA
// ============================================
export const timelineItems = [
  {
    id: 1,
    title: 'Started College',
    description: 'Joined SKCT for B.E. in Computer Science. The beginning of an exciting journey into the world of technology.',
    date: '2022-08-01',
    icon: 'GraduationCap',
    color: '#6366f1',
  },
  {
    id: 2,
    title: 'First Internship',
    description: 'Landed first internship as a web developer at a local startup. Built real projects and learned industry practices.',
    date: '2023-06-15',
    icon: 'Briefcase',
    color: '#22c55e',
  },
  {
    id: 3,
    title: 'Freelancing Journey',
    description: 'Started freelancing on the side, working with clients on web development and design projects.',
    date: '2024-01-10',
    icon: 'Rocket',
    color: '#f59e0b',
  },
  {
    id: 4,
    title: 'Final Year Project',
    description: 'Building EventSphere - a smart event and milestone management platform as the capstone project.',
    date: '2025-12-01',
    icon: 'Code',
    color: '#ef4444',
  },
  {
    id: 5,
    title: 'Graduation',
    description: 'Expected graduation with a degree in Computer Science. Ready to take on the tech industry!',
    date: '2026-05-30',
    icon: 'Award',
    color: '#8b5cf6',
  },
];

// ============================================
// TODAY'S FOCUS TASKS
// ============================================
export const todaysFocus = [
  { id: 1, title: 'Prepare Project Review Presentation', completed: false },
  { id: 2, title: 'Study System Design - Chapter 5', completed: false },
  { id: 3, title: 'Client Poster Delivery', completed: true },
  { id: 4, title: 'Review Pull Requests', completed: false },
  { id: 5, title: 'Update Resume', completed: true },
];

// ============================================
// ANALYTICS DATA (for Recharts)
// ============================================
export const categoryData = [
  { name: 'Work', value: 35, color: '#6366f1' },
  { name: 'Study', value: 28, color: '#22c55e' },
  { name: 'Personal', value: 15, color: '#f59e0b' },
  { name: 'Health', value: 12, color: '#ef4444' },
  { name: 'Finance', value: 5, color: '#8b5cf6' },
  { name: 'Travel', value: 5, color: '#06b6d4' },
];

export const monthlyActivity = [
  { month: 'Jan', events: 4, completed: 3 },
  { month: 'Feb', events: 6, completed: 5 },
  { month: 'Mar', events: 8, completed: 6 },
  { month: 'Apr', events: 5, completed: 4 },
  { month: 'May', events: 10, completed: 8 },
  { month: 'Jun', events: 7, completed: 5 },
];

export const weeklyProgress = [
  { day: 'Mon', tasks: 5 },
  { day: 'Tue', tasks: 8 },
  { day: 'Wed', tasks: 6 },
  { day: 'Thu', tasks: 9 },
  { day: 'Fri', tasks: 7 },
  { day: 'Sat', tasks: 3 },
  { day: 'Sun', tasks: 2 },
];

// ============================================
// HELPER: Get priority color
// ============================================
export function getPriorityColor(priority) {
  switch (priority) {
    case 'HIGH': return 'text-red-500 bg-red-50 dark:bg-red-950';
    case 'MEDIUM': return 'text-amber-500 bg-amber-50 dark:bg-amber-950';
    case 'LOW': return 'text-green-500 bg-green-50 dark:bg-green-950';
    default: return 'text-gray-500 bg-gray-50 dark:bg-gray-900';
  }
}

// HELPER: Get status color
export function getStatusColor(status) {
  switch (status) {
    case 'UPCOMING': return 'text-blue-600 bg-blue-50 dark:bg-blue-950';
    case 'COMPLETED': return 'text-green-600 bg-green-50 dark:bg-green-950';
    case 'CANCELLED': return 'text-gray-500 bg-gray-100 dark:bg-gray-800';
    default: return 'text-gray-500 bg-gray-50 dark:bg-gray-900';
  }
}

// HELPER: Get category color
export function getCategoryColor(category) {
  switch (category) {
    case 'WORK': return 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950';
    case 'STUDY': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950';
    case 'PERSONAL': return 'text-amber-600 bg-amber-50 dark:bg-amber-950';
    case 'HEALTH': return 'text-rose-600 bg-rose-50 dark:bg-rose-950';
    case 'FINANCE': return 'text-violet-600 bg-violet-50 dark:bg-violet-950';
    case 'TRAVEL': return 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950';
    default: return 'text-gray-600 bg-gray-50 dark:bg-gray-900';
  }
}

// HELPER: Calculate days remaining from today
export function getDaysRemaining(dateString) {
  const target = new Date(dateString);
  const today = new Date();
  const diff = target - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
