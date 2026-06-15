import { createContext, useContext, useState } from 'react';
import { events as initialEvents } from '../data/mockData';

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [searchQuery, setSearchQuery] = useState('');

  const addEvent = (newEvent) => {
    setEvents((prev) => [
      ...prev,
      {
        ...newEvent,
        id: Date.now(), // Generate a simple unique ID
        status: newEvent.status || 'UPCOMING',
      },
    ]);
  };

  const updateEvent = (id, updatedData) => {
    setEvents((prev) => prev.map((evt) => (evt.id === id ? { ...evt, ...updatedData } : evt)));
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((evt) => evt.id !== id));
  };

  return (
    <EventContext.Provider value={{ events, setEvents, addEvent, updateEvent, deleteEvent, searchQuery, setSearchQuery }}>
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
