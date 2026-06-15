import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CountdownSlider({ events }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // We only show UPCOMING HIGH priority events, up to 3
  const upcomingImportantEvents = events
    .filter((e) => e.status === 'UPCOMING')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  if (upcomingImportantEvents.length === 0) {
    return (
      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 text-center text-gray-500">
        No upcoming events to track.
      </div>
    );
  }

  const currentEvent = upcomingImportantEvents[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % upcomingImportantEvents.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + upcomingImportantEvents.length) % upcomingImportantEvents.length);
  };

  // Determine gradient color based on time left
  let gradientClass = 'from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600';
  const targetTime = new Date(currentEvent.date + 'T' + (currentEvent.time ? convertTo24Hour(currentEvent.time) : '10:00:00'));
  const daysLeft = (targetTime - new Date()) / (1000 * 60 * 60 * 24);

  if (daysLeft > 0 && daysLeft <= 1) {
    gradientClass = 'from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-red-50';
  } else if (daysLeft > 1 && daysLeft <= 3) {
    gradientClass = 'from-green-600 to-emerald-700 hover:from-green-500 hover:to-emerald-600 text-emerald-50';
  }

  // Animation variants
  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 20 : -20, opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction) => ({ zIndex: 0, x: direction < 0 ? 20 : -20, opacity: 0 })
  };

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradientClass} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500`}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      {/* Header & Controls */}
      <div className="relative flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-300" />
          <span className="text-sm font-medium opacity-90">
            Next Important Event {upcomingImportantEvents.length > 1 && `(${currentIndex + 1}/${upcomingImportantEvents.length})`}
          </span>
        </div>
        
        {/* Slider Controls */}
        {upcomingImportantEvents.length > 1 && (
          <div className="flex items-center gap-1">
            <button onClick={handlePrev} className="p-1 rounded-full hover:bg-white/20 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={handleNext} className="p-1 rounded-full hover:bg-white/20 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Slider Content */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentEvent.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            {/* Event title */}
            <h3 className="text-xl font-bold mb-1 truncate" title={currentEvent.title}>
              {currentEvent.title}
            </h3>

            {/* Event details */}
            <div className="flex flex-wrap items-center gap-4 text-sm opacity-90 mb-6">
              {currentEvent.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {currentEvent.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {currentEvent.time || '12:00 PM'}
              </span>
            </div>

            {/* Live Countdown */}
            <LiveCountdownTimer event={currentEvent} />
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Slider Dots */}
      {upcomingImportantEvents.length > 1 && (
        <div className="absolute bottom-4 right-6 flex gap-1.5">
          {upcomingImportantEvents.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LiveCountdownTimer({ event }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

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
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [event]);

  return (
    <div className="grid grid-cols-4 gap-3">
      <CountdownBox value={timeLeft.days} label="Days" />
      <CountdownBox value={timeLeft.hours} label="Hours" />
      <CountdownBox value={timeLeft.minutes} label="Minutes" />
      <CountdownBox value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}

function CountdownBox({ value, label }) {
  return (
    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center">
      <p className="text-2xl font-bold">{String(value).padStart(2, '0')}</p>
      <p className="text-xs text-indigo-200 mt-0.5">{label}</p>
    </div>
  );
}

function convertTo24Hour(timeStr) {
  try {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours);

    if (modifier === 'PM' && hours !== 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;

    return `${String(hours).padStart(2, '0')}:${minutes}:00`;
  } catch (e) {
    return '10:00:00';
  }
}
