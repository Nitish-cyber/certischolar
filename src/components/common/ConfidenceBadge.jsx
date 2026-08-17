// src/components/common/ConfidenceBadge.jsx
import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export const ConfidenceBadge = ({ score = 95, showTooltip = true, size = 'md' }) => {
  let level = 'High';
  let colorClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let icon = <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />;

  if (score < 70) {
    level = 'Low';
    colorClass = 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse';
    icon = <AlertCircle className="w-3.5 h-3.5 text-rose-600 mr-1" />;
  } else if (score < 90) {
    level = 'Medium';
    colorClass = 'bg-amber-50 text-amber-700 border-amber-200';
    icon = <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mr-1" />;
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5 font-medium'
  };

  return (
    <div className="inline-flex items-center group relative">
      <span
        className={`inline-flex items-center font-medium border rounded-full ${sizeClasses[size]} ${colorClass}`}
        title={`OCR Confidence: ${score}% (${level})`}
      >
        {icon}
        <span>{score}%</span>
        <span className="ml-1 opacity-75 hidden sm:inline">({level})</span>
      </span>

      {showTooltip && (
        <div className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 p-2 bg-slate-900 text-white text-xs rounded shadow-lg z-50 pointer-events-none">
          <p className="font-semibold mb-0.5">Extraction Confidence: {score}%</p>
          <p className="text-slate-300 text-[11px] leading-tight">
            {level === 'High' && 'High optical clarity. Reliable extraction.'}
            {level === 'Medium' && 'Moderate confidence. Recommended for officer review.'}
            {level === 'Low' && 'Low confidence. Requires mandatory manual review.'}
          </p>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
        </div>
      )}
    </div>
  );
};
