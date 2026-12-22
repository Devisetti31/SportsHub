import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '@/src/context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-80 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 bg-[#171717] text-white px-4 py-3 rounded-[14px] shadow-[0_24px_55px_rgba(23,23,23,0.22)] border border-[#B5122B] animate-fade-up"
        >
          <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold leading-tight">{toast.title}</p>
            {toast.detail && (
              <p className="text-xs text-neutral-300 mt-0.5 truncate">{toast.detail}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
