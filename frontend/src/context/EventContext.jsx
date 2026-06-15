import { createContext, useContext, useState } from 'react';
import { events as initialEvents, todaysFocus as initialFocusTasks } from '../data/mockData';

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [focusTasks, setFocusTasks] = useState(initialFocusTasks);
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

  const addFocusTask = (title) => {
    setFocusTasks((prev) => [
      ...prev,
      { id: Date.now(), title, completed: false },
    ]);
  };

  const toggleFocusTask = (id) => {
    setFocusTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteFocusTask = (id) => {
    setFocusTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <EventContext.Provider 
      value={{ 
        events, setEvents, addEvent, updateEvent, deleteEvent, 
        focusTasks, addFocusTask, toggleFocusTask, deleteFocusTask,
        searchQuery, setSearchQuery 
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
