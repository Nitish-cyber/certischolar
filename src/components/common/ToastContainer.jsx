// src/components/common/ToastContainer.jsx
import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts } = useApp();

  if (!toasts || toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-blue-600 shrink-0" />;
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-white border border-slate-200 shadow-xl rounded-xl p-3.5 flex items-start space-x-3 text-xs animate-in slide-in-from-bottom-5 duration-200"
        >
          {getIcon(t.type)}
          <div className="flex-1 min-w-0">
            <h5 className="font-bold text-slate-900 leading-tight">{t.title}</h5>
            <p className="text-slate-600 text-[11px] mt-0.5 leading-snug">{t.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
