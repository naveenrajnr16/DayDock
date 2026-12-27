import { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'info', duration = 3500) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast],
  );

  const toast = {
    success: (message) => addToast(message, 'success'),
    error: (message) => addToast(message, 'error', 4500),
    info: (message) => addToast(message, 'info'),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-full max-w-xs pointer-events-none px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-black/[0.06] dark:border-white/[0.1] bg-white/80 dark:bg-[#1C1C1E]/85 backdrop-blur-xl px-3.5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >
              {item.type === 'success' && (
                <CheckCircle2 className="w-4 h-4 text-[#34C759] dark:text-[#30D158] shrink-0" />
              )}
              {item.type === 'error' && (
                <AlertCircle className="w-4 h-4 text-[#FF3B30] dark:text-[#FF453A] shrink-0" />
              )}
              {item.type === 'info' && (
                <Info className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
              )}
              <p className="flex-1 text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                {item.message}
              </p>
              <button
                onClick={() => removeToast(item.id)}
                className="text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
