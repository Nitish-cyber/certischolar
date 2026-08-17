// src/components/common/HelpTooltip.jsx
import React, { useState } from 'react';
import { HelpCircle, Info, ShieldAlert } from 'lucide-react';

export const HelpTooltip = ({ text, title = 'Institutional Information', position = 'top' }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center ml-1 text-slate-400 hover:text-slate-600 cursor-pointer">
      <HelpCircle 
        className="w-3.5 h-3.5" 
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
      />
      {isOpen && (
        <div className={`absolute ${position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} left-1/2 transform -translate-x-1/2 w-64 p-2.5 bg-slate-900 text-white text-xs rounded-lg shadow-xl z-50 pointer-events-none`}>
          <div className="font-semibold text-slate-200 border-b border-slate-700 pb-1 mb-1.5 flex items-center">
            <Info className="w-3.5 h-3.5 mr-1 text-brand-400" />
            {title}
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">{text}</p>
        </div>
      )}
    </span>
  );
};
