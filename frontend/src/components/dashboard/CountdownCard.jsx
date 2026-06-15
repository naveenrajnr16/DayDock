/**
 * CountdownCard.jsx
 * 
 * The hero countdown widget for the Dashboard.
 * Shows the next important event with a live countdown timer.
 * 
 * This is the visual highlight of the dashboard — it updates every second
 * to show days, hours, and minutes remaining until the event.
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, MapPin, Clock } from 'lucide-react';

export default function CountdownCard({ event }) {
  // State to hold the countdown values
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Calculate the time remaining - runs every second
  useEffect(() => {
    function calculateTimeLeft() {
      const now = new Date();
      const target = new Date(event.date + 'T' + (event.time ? convertTo24Hour(event.time) : '10:00:00'));
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }

    // Calculate immediately, then every second
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    // Cleanup: stop the timer when the component unmounts
    return () => clearInterval(timer);
  }, [event]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      {/* Content */}
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-orange-300" />
          <span className="text-sm font-medium text-indigo-200">Next Important Event</span>
        </div>

        {/* Event title */}
        <h3 className="text-xl font-bold mb-1">{event.title}</h3>

        {/* Event details */}
        <div className="flex items-center gap-4 text-sm text-indigo-200 mb-6">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {event.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {event.time}
          </span>
        </div>

        {/* Countdown boxes */}
        <div className="grid grid-cols-4 gap-3">
          <CountdownBox value={timeLeft.days} label="Days" />
          <CountdownBox value={timeLeft.hours} label="Hours" />
          <CountdownBox value={timeLeft.minutes} label="Minutes" />
          <CountdownBox value={timeLeft.seconds} label="Seconds" />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Individual countdown box (e.g., "3 Days")
 */
function CountdownBox({ value, label }) {
  return (
    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center">
      <p className="text-2xl font-bold">{String(value).padStart(2, '0')}</p>
      <p className="text-xs text-indigo-200 mt-0.5">{label}</p>
    </div>
  );
}

/**
 * Helper: Convert 12-hour time string to 24-hour format
 * "10:00 AM" -> "10:00:00"
 * "2:00 PM"  -> "14:00:00"
 */
function convertTo24Hour(timeStr) {
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':');
  hours = parseInt(hours);

  if (modifier === 'PM' && hours !== 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;

  return `${String(hours).padStart(2, '0')}:${minutes}:00`;
}
