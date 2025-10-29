import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import Toast from './Toast';

export type ToastRecord = {
  id: number;
  message: string;
  tone?: 'success' | 'error' | 'info';
};

type ToastContextValue = {
  addToast: (message: string, tone?: ToastRecord['tone']) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

let toastId = 0;

const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const addToast = useCallback((message: string, tone: ToastRecord['tone'] = 'info') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, tone }]);
    const schedule = typeof window !== 'undefined' ? window.setTimeout : setTimeout;
    schedule(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 4000);
  }, []);

  const value = useMemo(() => ({ addToast }), [addToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast toasts={toasts} />
    </ToastContext.Provider>
  );
};

const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export { ToastProvider, useToast };
