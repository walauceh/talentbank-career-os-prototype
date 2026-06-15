import React, { useEffect } from "react";
import { Bell, ShieldAlert, CheckCircle, X } from "lucide-react";

export default function ToastSystem({ toasts, setToasts }) {
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // Auto close after 3 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const isAntiGhosting = toast.type === "antighosting";

  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-lg border shadow-lg transition-all duration-300 transform translate-y-0 animate-slide-in ${
        isAntiGhosting
          ? "bg-slate-900 border-zinc-700 text-zinc-100"
          : toast.type === "success"
          ? "bg-emerald-950 border-emerald-800 text-emerald-100"
          : "bg-slate-900 border-slate-700 text-slate-100"
      }`}
    >
      <div className="mt-0.5">
        {isAntiGhosting ? (
          <ShieldAlert className="w-5 h-5 text-amber-500" />
        ) : toast.type === "success" ? (
          <CheckCircle className="w-5 h-5 text-emerald-400" />
        ) : (
          <Bell className="w-5 h-5 text-indigo-400" />
        )}
      </div>
      
      <div className="flex-1">
        {isAntiGhosting ? (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-500">
              Anti-Ghosting Protocol
            </h4>
            <p className="mt-1 text-sm font-medium text-zinc-200">
              {toast.message}
            </p>
          </div>
        ) : (
          <p className="text-sm font-medium">{toast.message}</p>
        )}
      </div>

      <button
        onClick={onClose}
        className="text-zinc-400 hover:text-zinc-200 transition-colors p-0.5 rounded hover:bg-zinc-800"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
