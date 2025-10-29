import { AnimatePresence, motion } from 'framer-motion';
import { ToastRecord } from './ToastContext';

interface ToastProps {
  toasts: ToastRecord[];
}

const toneStyles: Record<NonNullable<ToastRecord['tone']>, string> = {
  success: 'bg-primary text-primaryLight border border-primaryDark/30',
  error: 'bg-red-100 text-red-900 border border-red-300',
  info: 'bg-primaryLight text-primaryDark border border-primary/40'
};

const Toast = ({ toasts }: ToastProps) => (
  <div className="pointer-events-none fixed inset-x-0 top-4 z-[9999] flex flex-col items-center gap-3 px-4">
    <AnimatePresence>
      {toasts.map((toast) => (
        <motion.div
          key={toast.id}
          className={`pointer-events-auto w-full max-w-sm rounded-lg px-4 py-3 text-sm shadow-card ${toneStyles[toast.tone ?? 'info']}`}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);

export default Toast;
