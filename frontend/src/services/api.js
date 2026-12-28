/**
 * Centralized API client for the DayDock Spring Boot backend.
 *
 * - Attaches `Authorization: Bearer <token>` automatically when present.
 * - Unwraps the backend's `ApiResponse<T>` envelope (`{ success, message, data }`).
 * - Redirects to `/login` on `401 Unauthorized` (outside auth routes).
 */

export const TOKEN_KEY = 'daydock_token';
export const USER_KEY = 'daydock_user';

// One-time migration from legacy EventSphere storage keys
if (typeof window !== 'undefined') {
  const legacyToken = localStorage.getItem('eventsphere_token');
  if (legacyToken && !localStorage.getItem(TOKEN_KEY)) {
    localStorage.setItem(TOKEN_KEY, legacyToken);
    localStorage.removeItem('eventsphere_token');
  }
  const legacyUser = localStorage.getItem('eventsphere_user');
  if (legacyUser && !localStorage.getItem(USER_KEY)) {
    localStorage.setItem(USER_KEY, legacyUser);
    localStorage.removeItem('eventsphere_user');
  }
}

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');

async function request(endpoint, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Unable to reach the server. Please ensure the backend is running.');
  }

  // Handle expired or invalid JWT
  if (response.status === 401 && !endpoint.startsWith('/api/auth/')) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
      window.location.href = '/login';
    }
    throw new Error('Session expired. Please sign in again.');
  }

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const errorMessage =
      payload?.message ||
      (payload?.data && typeof payload.data === 'object'
        ? Object.values(payload.data).join(', ')
        : null) ||
      `Request failed (${response.status})`;
    throw new Error(errorMessage);
  }

  // Unwrap Spring Boot ApiResponse<T>
  if (payload && typeof payload === 'object' && 'success' in payload && 'data' in payload) {
    if (!payload.success) {
      throw new Error(payload.message || 'Operation failed');
    }
    return payload.data;
  }

  return payload;
}

export const api = {
  // Auth
  login: (credentials) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  register: (data) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  googleLogin: (credential) =>
    request('/api/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    }),

  // User Profile & Password
  updateProfile: (data) =>
    request('/api/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  changePassword: (data) =>
    request('/api/users/password', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // AI Schedule Assistant (private events excluded server-side)
  queryAssistant: (message) =>
    request('/api/assistant/query', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),

  // Dashboard
  getDashboard: () => request('/api/dashboard'),

  // Events
  getEvents: () => request('/api/events'),
  getEventById: (id) => request(`/api/events/${id}`),
  createEvent: (eventData) =>
    request('/api/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    }),
  updateEvent: (id, eventData) =>
    request(`/api/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    }),
  deleteEvent: (id) =>
    request(`/api/events/${id}`, {
      method: 'DELETE',
    }),

  // Milestones
  getMilestones: () => request('/api/milestones'),
  getMilestoneById: (id) => request(`/api/milestones/${id}`),
  createMilestone: (milestoneData) =>
    request('/api/milestones', {
      method: 'POST',
      body: JSON.stringify(milestoneData),
    }),
  updateMilestone: (id, milestoneData) =>
    request(`/api/milestones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(milestoneData),
    }),
  deleteMilestone: (id) =>
    request(`/api/milestones/${id}`, {
      method: 'DELETE',
    }),
};
