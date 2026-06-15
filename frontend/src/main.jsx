/**
 * main.jsx
 * 
 * Entry point of the React application.
 * Sets up the ThemeProvider and renders the App.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import { EventProvider } from './context/EventContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <EventProvider>
        <App />
      </EventProvider>
    </ThemeProvider>
  </StrictMode>,
);
