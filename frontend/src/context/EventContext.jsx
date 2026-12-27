import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const EventContext = createContext();

export function EventProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const toast = useToast();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [dashboardRevision, setDashboardRevision] = useState(0);

  const bumpDashboard = () => setDashboardRevision((n) => n + 1);

  const fetchEvents = useCallback(async () => {
    if (!isAuthenticated) {
      setEvents([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await api.getEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const addEvent = useCallback(
    async (eventPayload) => {
      const created = await api.createEvent(eventPayload);
      setEvents((prev) => [...prev, created]);
      bumpDashboard();
      toast.success('Event created');
      return created;
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const updateEvent = useCallback(
    async (id, eventPayload) => {
      const updated = await api.updateEvent(id, eventPayload);
      setEvents((prev) => prev.map((evt) => (evt.id === id ? updated : evt)));
      bumpDashboard();
      toast.success('Event updated');
      return updated;
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const deleteEvent = useCallback(
    async (id) => {
      await api.deleteEvent(id);
      setEvents((prev) => prev.filter((evt) => evt.id !== id));
      bumpDashboard();
      toast.success('Event deleted');
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent,
        searchQuery,
        setSearchQuery,
        isAddEventOpen,
        setIsAddEventOpen,
        dashboardRevision,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}
